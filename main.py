from functools import lru_cache
from pathlib import Path
import pandas as pd
from fastapi import FastAPI, Depends, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sqlalchemy.orm import Session

from weather import recommend_crop
from fertilizer import fertilizer_advice, DOSE
from database import Prediction, CropGuide, Farmer, Officer, get_db

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR / "Frontend"
app = FastAPI(title="CropWise")
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

class LoginInput(BaseModel):
    role: str
    username: str
    password: str

SUPPORTED_LANGUAGES = {"en", "te", "hi", "ml", "kn", "ta"}


def normalize_language(code: str | None) -> str:
    value = (code or "en").strip().lower()
    return value if value in SUPPORTED_LANGUAGES else "en"


class FarmerInput(BaseModel):
    name: str
    officer_id: int | None = None
    preferred_language: str = "en"


class FarmerLanguageInput(BaseModel):
    preferred_language: str

class CropInput(BaseModel):
    state: str = "Telangana"
    district: str = "Hyderabad"
    season: str = "Kharif"
    ph: float = 6.5
    nitrogen: float = 1.2
    soc: float = 12.0
    clay: float = 25.0
    sand: float = 40.0
    farmer_id: int | None = None

@lru_cache(maxsize=1)
def load_dataset():
    path = BASE_DIR / "india_district_crop_dataset_1997_2015.csv"
    df = pd.read_csv(path)
    df.columns = df.columns.str.strip().str.lower()
    df["state"] = df["state"].astype(str).str.strip()
    df["district"] = df["district"].astype(str).str.strip()
    return df

def clean_name(name):
    return str(name).strip().lower().replace(" ", "").replace("-", "").replace("_", "").replace(".", "")

@app.get("/")
def home():
    return FileResponse(FRONTEND_DIR / "index.html")

@app.post("/login")
def login(data: LoginInput, db: Session = Depends(get_db)):
    if data.role != "officer":
        raise HTTPException(status_code=400, detail="Only Agricultural Officer role is supported")
    username = data.username.strip()
    password = data.password.strip()
    if not username or not password:
        raise HTTPException(status_code=400, detail="Enter username and password")

    officer = db.query(Officer).filter(Officer.username == username).first()
    if not officer:
        officer = Officer(username=username, password=password)
        db.add(officer)
        db.commit()
        db.refresh(officer)
    elif officer.password != password:
        raise HTTPException(status_code=401, detail="Wrong password")

    return {"officer_id": officer.id, "username": officer.username, "role": "Agricultural Officer"}

@app.post("/farmers")
def add_farmer(data: FarmerInput, db: Session = Depends(get_db)):
    name = data.name.strip()
    if not name:
        raise HTTPException(status_code=400, detail="Enter farmer name")
    lang = normalize_language(data.preferred_language)
    farmer = Farmer(name=name, officer_id=data.officer_id, preferred_language=lang)
    db.add(farmer)
    db.commit()
    db.refresh(farmer)
    return {"id": farmer.id, "name": farmer.name, "preferred_language": farmer.preferred_language}

@app.get("/farmers")
def get_farmers(officer_id: int | None = None, db: Session = Depends(get_db)):
    query = db.query(Farmer)
    if officer_id is not None:
        query = query.filter(Farmer.officer_id == officer_id)
    farmers = query.order_by(Farmer.name).all()
    return [{"id": f.id, "name": f.name, "preferred_language": f.preferred_language or "en"} for f in farmers]


@app.patch("/farmers/{farmer_id}/language")
def update_farmer_language(farmer_id: int, data: FarmerLanguageInput, db: Session = Depends(get_db)):
    lang = data.preferred_language.strip().lower()
    if lang not in SUPPORTED_LANGUAGES:
        raise HTTPException(status_code=400, detail="Unsupported language")
    farmer = db.query(Farmer).filter(Farmer.id == farmer_id).first()
    if farmer is None:
        raise HTTPException(status_code=404, detail="Farmer not found")
    farmer.preferred_language = lang
    db.commit()
    return {"id": farmer.id, "preferred_language": farmer.preferred_language}

@app.get("/locations")
def locations():
    df = load_dataset()
    states = {}
    for state, group in df.groupby("state"):
        states[state] = sorted(group["district"].unique().tolist())
    return {"states": states}

@app.get("/district-analysis")
def district_analysis(state: str, district: str):
    df = load_dataset()
    data = df[
        (df["state"].apply(clean_name) == clean_name(state)) &
        (df["district"].apply(clean_name) == clean_name(district))
    ]
    if data.empty:
        return {"message": "District not found", "crops": []}

    counts = data["dominant_crop"].value_counts()
    crops = [{"crop": str(crop), "records": int(count)} for crop, count in counts.head(5).items()]
    result = {
        "state": state,
        "district": district,
        "analysis": "Historical dominant crop records",
        "total_records": len(data),
        "unique_crops": len(counts),
        "crops": crops
    }
    if "year" in data.columns:
        leader = crops[0]["crop"]
        trend = (
            data.assign(selected=data["dominant_crop"].astype(str).eq(leader).astype(int))
            .groupby("year")["selected"]
            .sum()
            .sort_index()
            .cumsum()
        )
        result["trend"] = {
            "crop": leader,
            "points": [{"year": int(year), "total": int(total)} for year, total in trend.items()]
        }
    return result

CROP_FIELDS = {
    "Soil pH": "soil_ph_h2o_0_30cm",
    "Nitrogen": "soil_total_n_g_kg_0_30cm",
    "Organic carbon": "soil_soc_g_kg_0_30cm",
    "Clay": "soil_clay_pct_0_30cm",
    "Sand": "soil_sand_pct_0_30cm",
    "Temperature": "temp_mean_c",
    "Rainfall": "rainfall_mm"
}

def crop_conditions(group):
    conditions = {}
    for label, column in CROP_FIELDS.items():
        values = pd.to_numeric(group[column], errors="coerce").dropna()
        if not values.empty:
            conditions[label] = {
                "low": round(float(values.quantile(0.10)), 2),
                "high": round(float(values.quantile(0.90)), 2)
            }
    return conditions

@lru_cache(maxsize=None)
def ranges_for(crop):
    group = load_dataset()[lambda d: d["dominant_crop"] == crop]
    return crop_conditions(group), len(group)

def make_crop_guide():
    records = []
    for crop, group in load_dataset().groupby("dominant_crop"):
        records.append({
            "crop_name": str(crop),
            "record_count": int(len(group)),
            "season_data": {str(k): int(v) for k, v in group["season"].value_counts().items()},
            "conditions": crop_conditions(group),
            "source_note": "Observed 10th–90th percentile from CropWise historical dataset records (1997–2015). These values describe the dataset; they are not guaranteed agronomic optimum ranges."
        })
    return records

@app.get("/crop-guide")
def crop_guide(db: Session = Depends(get_db)):
    if db.query(CropGuide).count() == 0:
        for item in make_crop_guide():
            db.add(CropGuide(**item))
        db.commit()
    rows = db.query(CropGuide).order_by(CropGuide.crop_name).all()
    return [{
        "crop_name": row.crop_name,
        "record_count": row.record_count,
        "season_data": row.season_data or {},
        "conditions": row.conditions or {},
        "source_note": row.source_note
    } for row in rows]

@app.post("/predict")
def predict(data: CropInput, db: Session = Depends(get_db)):
    if data.farmer_id is not None:
        farmer = db.query(Farmer).filter(Farmer.id == data.farmer_id).first()
        if farmer is None:
            raise HTTPException(status_code=404, detail="Farmer not found")

    try:
        result = recommend_crop(
            data.state.strip(), data.district.strip(), data.season,
            data.ph, data.nitrogen, data.soc, data.clay, data.sand
        )
    except Exception:
        result = {"error": "Weather service did not respond"}

    if result.get("status") == "Success":
        soil = {"ph": data.ph, "nitrogen": data.nitrogen, "soc": data.soc}
        rain = result["historical_weather"]["rainfall"]
        result["fertilizer_advice"] = [
            fertilizer_advice(c["crop"], soil, rain, *ranges_for(c["crop"]))
            for c in result["top_3_crops"] if c["crop"] in DOSE
        ]

    record = Prediction(
        farmer_id=data.farmer_id,
        state=data.state,
        district=data.district,
        season=data.season,
        ph=data.ph,
        nitrogen=data.nitrogen,
        soc=data.soc,
        clay=data.clay,
        sand=data.sand,
        status=result.get("status", result.get("error", "SUCCESS")),
        prediction_result=result
    )
    db.add(record)
    db.commit()
    return result

@app.get("/history")
def history(farmer_id: int | None = None, db: Session = Depends(get_db)):
    query = db.query(Prediction)
    if farmer_id is not None:
        query = query.filter(Prediction.farmer_id == farmer_id)
    rows = query.order_by(Prediction.created_at.desc()).limit(100).all()
    return [{
        "id": row.id,
        "farmer_id": row.farmer_id,
        "state": row.state,
        "district": row.district,
        "season": row.season,
        "ph": row.ph,
        "nitrogen": row.nitrogen,
        "soc": row.soc,
        "clay": row.clay,
        "sand": row.sand,
        "status": row.status,
        "prediction_result": row.prediction_result,
        "created_at": row.created_at.isoformat() if row.created_at else None
    } for row in rows]

@app.delete("/history")
def clear_history(farmer_id: int | None = None, db: Session = Depends(get_db)):
    query = db.query(Prediction)
    if farmer_id is not None:
        query = query.filter(Prediction.farmer_id == farmer_id)
    deleted = query.delete(synchronize_session=False)
    db.commit()
    return {"message": "History cleared", "deleted": deleted}

@app.delete("/history/{prediction_id}")
def delete_history(prediction_id: int, db: Session = Depends(get_db)):
    row = db.query(Prediction).filter(Prediction.id == prediction_id).first()
    if row is None:
        raise HTTPException(status_code=404, detail="Prediction not found")
    db.delete(row)
    db.commit()
    return {"message": "Prediction deleted"}
