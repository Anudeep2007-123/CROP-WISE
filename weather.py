import calendar
import traceback
from datetime import date, timedelta
from functools import lru_cache
from pathlib import Path

import joblib
import pandas as pd
import requests

BASE_DIR = Path(__file__).resolve().parent
bundle = joblib.load(BASE_DIR / "crop_model_bundle.joblib")

months = {
    "Kharif": [6, 7, 8, 9, 10],
    "Rabi": [11, 12, 1, 2, 3],
    "Summer": [3, 4, 5]
}

season_dates = {"Kharif": (6, 10), "Rabi": (11, 3), "Summer": (3, 5)}

FORECAST_MAX_DAYS = 216    
MIN_COVERAGE = 0.6        


class ForecastUnavailable(Exception):
    """Raised when the forecast cannot be used. The message is shown to the user."""


def check_range(feature, value):
    minimum = bundle["minimum"][feature]
    maximum = bundle["maximum"][feature]

    if value < minimum or value > maximum:
        return {
            "feature": feature,
            "value": round(float(value), 2),
            "minimum": round(float(minimum), 2),
            "maximum": round(float(maximum), 2)
        }
    return None



def _clean_key(name):
    return (
        str(name)
        .strip()
        .lower()
        .replace(" ", "")
        .replace("-", "")
        .replace("_", "")
        .replace(".", "")
    )


@lru_cache(maxsize=1)
def _district_lookup():
    """Load district centroids, elevation, and seasonal weather averages from the local dataset."""
    csv_path = BASE_DIR / "india_district_crop_dataset_1997_2015.csv"
    cols = [
        "state", "district", "season",
        "centroid_lat", "centroid_lon", "elevation_m",
        "temp_mean_c", "humidity_pct", "rainfall_mm",
    ]
    df = pd.read_csv(csv_path, usecols=cols, low_memory=False)
    df["state_key"] = df["state"].map(_clean_key)
    df["district_key"] = df["district"].map(_clean_key)
    df["season_key"] = df["season"].astype(str).str.strip().str.title()

    lookup = {}
    for (s_key, d_key), group in df.groupby(["state_key", "district_key"]):
        seasons = {}
        for s_name, s_group in group.groupby("season_key"):
            seasons[s_name] = (
                float(s_group["temp_mean_c"].mean()),
                float(s_group["humidity_pct"].mean()),
                float(s_group["rainfall_mm"].mean()),
            )
        lookup[(s_key, d_key)] = {
            "latitude": float(group["centroid_lat"].iloc[0]),
            "longitude": float(group["centroid_lon"].iloc[0]),
            "elevation_m": float(group["elevation_m"].iloc[0]),
            "seasons": seasons,
            "fallback_weather": (
                float(group["temp_mean_c"].mean()),
                float(group["humidity_pct"].mean()),
                float(group["rainfall_mm"].mean()),
            ),
        }
    return lookup


def get_dataset_weather(state, district, season):
    entry = _district_lookup().get((_clean_key(state), _clean_key(district)))
    if not entry:
        return None
    return entry["seasons"].get(season) or entry["fallback_weather"]


def get_location(state, district):
    # 1. Instant local lookup from the district dataset (avoids Nominatim cloud IP blocks)
    local = _district_lookup().get((_clean_key(state), _clean_key(district)))
    if local is not None:
        return {
            "latitude": local["latitude"],
            "longitude": local["longitude"],
            "elevation_m": local["elevation_m"],
        }

    errors = []

    # 2. Open-Meteo Geocoding fallback (cloud-friendly, no API key required)
    try:
        response = requests.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={"name": district, "count": 10, "language": "en", "format": "json"},
            timeout=15,
        )
        response.raise_for_status()
        results = response.json().get("results") or []
        state_norm = _clean_key(state)
        india_matches = [r for r in results if r.get("country_code") == "IN"]
        for item in india_matches:
            if state_norm and state_norm in _clean_key(item.get("admin1", "")):
                return {"latitude": float(item["latitude"]), "longitude": float(item["longitude"])}
        if india_matches:
            return {"latitude": float(india_matches[0]["latitude"]), "longitude": float(india_matches[0]["longitude"])}
        if results:
            return {"latitude": float(results[0]["latitude"]), "longitude": float(results[0]["longitude"])}
    except requests.RequestException as error:
        errors.append("Open-Meteo geocoding failed: " + str(error))

    # 3. OpenStreetMap Nominatim final fallback
    try:
        response = requests.get(
            "https://nominatim.openstreetmap.org/search",
            params={
                "q": district + ", " + state + ", India",
                "format": "jsonv2",
                "limit": 5
            },
            headers={
                "User-Agent": "CropWise/1.0 (https://github.com/Anudeep2007-123/CROP-WISE)"
            },
            timeout=20
        )
        response.raise_for_status()
        places = response.json()
        for place in places:
            return {
                "latitude": float(place["lat"]),
                "longitude": float(place["lon"])
            }
        return None
    except requests.RequestException as error:
        errors.append("OpenStreetMap location service failed: " + str(error))

    raise RuntimeError("; ".join(errors))


def get_historical_weather(lat, lon, season):
    response = requests.get(
        "https://power.larc.nasa.gov/api/temporal/daily/point",
        params={
            "parameters": "T2M,RH2M,PRECTOTCORR",
            "community": "AG",
            "longitude": lon,
            "latitude": lat,
            "start": "19970101",
            "end": "20151231",
            "format": "JSON"
        },
        timeout=60
    )
    response.raise_for_status()

    data = pd.DataFrame(response.json()["properties"]["parameter"])
    data.index = pd.to_datetime(data.index, format="%Y%m%d")
    data = data.replace(-999, float("nan")).dropna()
    data = data[data.index.month.isin(months[season])]

    if data.empty:
        return None

    temperature = float(data["T2M"].mean())
    humidity = float(data["RH2M"].mean())
    yearly_rain = data["PRECTOTCORR"].groupby(data.index.year).sum()
    return temperature, humidity, float(yearly_rain.mean())

def season_window(season, today):
    """Start and end date of the current or next occurrence of a season."""
    start_month, end_month = season_dates[season]

    for year in (today.year - 1, today.year, today.year + 1):
        end_year = year if end_month >= start_month else year + 1
        start = date(year, start_month, 1)
        end = date(end_year, end_month, calendar.monthrange(end_year, end_month)[1])
        if end >= today:
            return start, end


def get_forecast_weather(lat, lon, season):
    today = date.today()
    start, end = season_window(season, today)
    season_days = (end - start).days + 1

    first = max(start, today)
    last = min(end, today + timedelta(days=FORECAST_MAX_DAYS))
    covered = (last - first).days + 1

    if covered <= 0 or covered / season_days < MIN_COVERAGE:
        raise ForecastUnavailable(
            "The forecast covers only " + str(max(covered, 0)) + " of the " + str(season_days) +
            " days of the next " + season + " season, so 1997-2015 averages were used instead."
        )

    response = requests.get(
        "https://seasonal-api.open-meteo.com/v1/seasonal",
        params={
            "latitude": lat,
            "longitude": lon,
            "daily": "temperature_2m_mean,relative_humidity_2m_mean,precipitation_sum",
            "start_date": first.isoformat(),
            "end_date": last.isoformat(),
            "timezone": "auto"
        },
        timeout=60
    )
    response.raise_for_status()
    daily = response.json()["daily"]

    def average(name):
        columns = [pd.to_numeric(pd.Series(values), errors="coerce")
                   for key, values in daily.items() if key.startswith(name)]
        if not columns:
            raise ForecastUnavailable("The forecast did not include " + name + ", so 1997-2015 averages were used.")
        return float(pd.concat(columns, axis=1).mean(axis=1).mean())

    temperature = average("temperature_2m_mean")
    humidity = average("relative_humidity_2m_mean")
    rain_per_day = average("precipitation_sum")

    if pd.isna([temperature, humidity, rain_per_day]).any():
        raise ForecastUnavailable("The forecast had missing values, so 1997-2015 averages were used.")

    rainfall = rain_per_day * season_days

    note = "ECMWF seasonal forecast for " + first.strftime("%d %b %Y") + " to " + last.strftime("%d %b %Y") + "."
    if covered < season_days:
        note += " Part of the season has already started; rainfall is scaled to the full season."
    return temperature, humidity, rainfall, note

def recommend_crop(state, district, season, ph, nitrogen, soc, clay, sand, weather_mode="forecast"):
    season = season.strip().title()
    if season not in months:
        return {"error": "Invalid season", "allowed_seasons": list(months.keys())}

    soil = {
        "soil_ph_h2o_0_30cm": ph,
        "soil_total_n_g_kg_0_30cm": nitrogen,
        "soil_soc_g_kg_0_30cm": soc,
        "soil_clay_pct_0_30cm": clay,
        "soil_sand_pct_0_30cm": sand
    }

    invalid = []
    for feature, value in soil.items():
        error = check_range(feature, value)
        if error:
            invalid.append(error)

    if invalid:
        return {"status": "Out of Range", "invalid_values": invalid}

    try:
        place = get_location(state, district)

    except RuntimeError as error:
        return {
        "error": "Weather location service is unavailable",
        "details": str(error)
    }

    if place is None:
        return {
        "error": "District was not found by the location service",
        "state": state,
        "district": district
    }

    lat = place["latitude"]
    lon = place["longitude"]


    source = "historical"
    note = "Average of daily NASA POWER records, 1997-2015."
    weather = None

    if weather_mode == "forecast":
        try:
            temperature, humidity, rainfall, note = get_forecast_weather(lat, lon, season)
            weather = (temperature, humidity, rainfall)
            source = "forecast"
        except ForecastUnavailable as problem:
            note = str(problem)
        except Exception:
            traceback.print_exc()
            note = "The forecast service did not respond, so 1997-2015 averages were used instead."

    if weather is None:
        try:
            weather = get_historical_weather(lat, lon, season)
        except Exception:
            traceback.print_exc()
            weather = None
        if weather is None:
            weather = get_dataset_weather(state, district, season)
            if weather is None:
                return {"error": "Historical weather not available"}
            note = "Average of historical district climate records (1997-2015)."

    temperature, humidity, rainfall = weather

    elevation = place.get("elevation_m")
    try:
        response = requests.get(
            "https://api.open-meteo.com/v1/elevation",
            params={"latitude": lat, "longitude": lon},
            timeout=15
        )
        response.raise_for_status()
        elevation = float(response.json()["elevation"][0])
    except Exception:
        if elevation is None:
            raise

    automatic = {
        "temp_mean_c": temperature,
        "humidity_pct": humidity,
        "rainfall_mm": rainfall,
        "elevation_m": elevation
    }
    for feature, value in automatic.items():
        error = check_range(feature, value)
        if error:
            invalid.append(error)

    if invalid:
        return {"status": "Out of Range", "invalid_values": invalid}

    sample = pd.DataFrame([{
        "soil_ph_h2o_0_30cm": ph,
        "soil_total_n_g_kg_0_30cm": nitrogen,
        "soil_soc_g_kg_0_30cm": soc,
        "soil_clay_pct_0_30cm": clay,
        "soil_sand_pct_0_30cm": sand,
        "temp_mean_c": temperature,
        "humidity_pct": humidity,
        "rainfall_mm": rainfall,
        "elevation_m": elevation,
        "season": season
    }])
    sample = pd.get_dummies(sample, columns=["season"])
    sample = sample.reindex(columns=bundle["features"], fill_value=0)
    scaled = bundle["scaler"].transform(sample)

    if "iso" in bundle:
        if bundle["iso"].predict(scaled)[0] == -1:
            return {"status": "Anomaly Detected", "message": "Values are unusual compared with training data"}

    probabilities = bundle["model"].predict_proba(scaled)[0]
    crops = bundle["model"].classes_
    top = probabilities.argsort()[-3:][::-1]


    recommendations = []

    for i in top:
        crop = str(crops[i])
        confidence = round(float(probabilities[i] * 100), 2)

        
        description = (
        f"{crop} was ranked by the model. "
        f"Your soil contains {sand}% sand and "
        f"{clay}% clay, which were considered "
        f"by the model during prediction."
        )


        recommendations.append({
            "crop": crop,
            "confidence": confidence,
            "description": description
        })

    
    return {
        "status": "Success",
        "state": state,
        "district": district,
        "season": season,
        "weather_source": source,     
        "weather_note": note,        
        "historical_weather": {      
            "temperature": round(temperature, 2),
            "humidity": round(humidity, 2),
            "rainfall": round(rainfall, 2)
        },
        "top_3_crops": recommendations
    }
