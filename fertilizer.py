# Typical fertilizer dose (kg per hectare) as (N, P2O5, K2O) for the crops the model can predict.
# These are common package-of-practice values. Confirm with your local agriculture office.
DOSE = {
    "Rice": (120, 60, 40), "Wheat": (120, 60, 40), "Maize": (120, 60, 40),
    "Bajra": (80, 40, 40), "Jowar": (80, 40, 40), "Cotton(lint)": (120, 60, 60),
    "Groundnut": (25, 50, 50), "Gram": (20, 40, 20), "Moong(Green Gram)": (20, 40, 20),
    "Soyabean": (30, 60, 40), "Potato": (180, 80, 100), "Sugarcane": (250, 100, 100),
    "Rapeseed &Mustard": (80, 40, 40), "Jute": (60, 30, 30), "Dry chillies": (120, 60, 60),
}


def level(value, low, high):
    if value < low:
        return "Low"
    if value > high:
        return "High"
    return "Normal"


def fertilizer_advice(crop, soil, rainfall, ranges, records):
    n, p, k = DOSE[crop]
    values = {"Soil pH": soil["ph"], "Nitrogen": soil["nitrogen"],
              "Organic carbon": soil["soc"], "Rainfall": rainfall}

    # Step 1: compare each of your values with the normal range for this crop (the proof table)
    checks = []
    for name, value in values.items():
        low, high = ranges[name]["low"], ranges[name]["high"]
        checks.append({"name": name, "yours": round(value, 2), "low": low, "high": high,
                       "level": level(value, low, high)})
    result = {c["name"]: c["level"] for c in checks}

    # Step 2: every comparison result decides one piece of advice
    actions = []
    if result["Nitrogen"] == "Low":
        n = n * 1.2
        actions.append("Nitrogen is Low, so the nitrogen dose is increased by 20%.")
    elif result["Nitrogen"] == "High":
        n = n * 0.8
        actions.append("Nitrogen is High, so the nitrogen dose is reduced by 20%.")
    else:
        actions.append("Nitrogen is Normal, so the standard nitrogen dose is enough.")

    if result["Organic carbon"] == "Low":
        actions.append("Organic carbon is Low, so add 5 tonnes of farmyard manure or compost per hectare.")
    if result["Soil pH"] == "Low":
        actions.append("Soil is more acidic than usual for this crop, so apply agricultural lime (usually 2-4 quintal/ha).")
    if result["Soil pH"] == "High":
        actions.append("Soil is more alkaline than usual for this crop, so use gypsum or sulphur and avoid extra urea.")

    if result["Rainfall"] == "High":
        actions.append("Rainfall is High, so split nitrogen into 3 doses to avoid washing it away.")
    elif result["Rainfall"] == "Low":
        actions.append("Rainfall is Low, so apply all fertilizer at sowing and irrigate after applying.")
    else:
        actions.append("Rainfall is Normal, so apply half nitrogen at sowing and half 30 days later.")

    # Step 3: change nutrients into fertilizer bags (Urea 46% N, SSP 16% P2O5, MOP 60% K2O)
    return {
        "crop": crop, "records": records, "checks": checks, "actions": actions,
        "dose": {"N": round(n), "P2O5": p, "K2O": k},
        "products": {"Urea": round(n / 0.46), "SSP": round(p / 0.16), "MOP": round(k / 0.60)},
    }
