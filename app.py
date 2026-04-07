from flask import Flask, request, jsonify
from flask_cors import CORS
import os

from crop_service import get_top_crops, get_all_districts
from soil_service import predict_soil
from weather_service import get_weather_data
from best_crop_engine import predict_best_crop
from price_service import predict_price

# NEW SERVICES
from auth_service import register_farmer, login_farmer
from history_service import save_prediction
from firebase_service import db


# -----------------------------
# Create Flask App
# -----------------------------
app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# -----------------------------
# Farmer Registration
# -----------------------------
@app.route("/api/register", methods=["POST"])
def register():

    data = request.json

    farmer_id = register_farmer(
        data["name"],
        data["email"],
        data["password"]
    )

    return jsonify({
        "status": "success",
        "farmer_id": farmer_id
    })


# -----------------------------
# Farmer Login
# -----------------------------
@app.route("/api/login", methods=["POST"])
def login():

    data = request.json

    farmer = login_farmer(
        data["email"],
        data["password"]
    )

    if farmer:

        return jsonify({
            "status": "success",
            "farmer_id": farmer["farmer_id"],
            "name": farmer["name"]
        })

    return jsonify({"status": "error"})


# -----------------------------
# Get All Districts
# -----------------------------
@app.route("/api/districts")
def districts():
    return jsonify(get_all_districts())


# -----------------------------
# Top Crops
# -----------------------------
@app.route("/api/top-crops", methods=["POST"])
def top_crops():

    data = request.json

    district = data["district"]
    season = data["season"]

    crops = get_top_crops(district, season)

    result = [
        {"name": crop[0], "type": crop[1], "yield": "High"}
        for crop in crops
    ]

    return jsonify({"crops": result})


# -----------------------------
# Soil Prediction
# -----------------------------
@app.route("/api/predict-soil", methods=["POST"])
def soil_predict():

    file = request.files["soil_image"]

    path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(path)

    soil, confidence = predict_soil(path)

    return jsonify({
        "soil_type": soil,
        "confidence": confidence
    })


# -----------------------------
# Weather
# -----------------------------
@app.route("/api/weather", methods=["POST"])
def weather():

    district = request.json["district"]

    data = get_weather_data(district)

    return jsonify(data)


# -----------------------------
# Best Crop
# -----------------------------
@app.route("/api/best-crop", methods=["POST"])
def best_crop():

    data = request.json

    best, breakdown = predict_best_crop(
        [c["name"] for c in data["topCrops"]],
        data["soilType"].lower(),
        data["weather"]
    )

    price_data = predict_price(best, data["district"], data.get("state"))

    price = price_data["predicted_price"]

    # Save prediction to Firebase history
    if "farmer_id" in data:

        save_prediction({
            "farmer_id": data["farmer_id"],
            "district": data["district"],
            "season": data["season"],
            "soil": data["soilType"],
            "crop": best,
            "price": price
        })

    return jsonify({
        "cropName": best,
        "score": breakdown["Total Score"],
        "soilScore": breakdown["Soil Suitability"],
        "weatherScore": breakdown["Weather Suitability"],
        "rainfallScore": breakdown["Rainfall Suitability"],
        "marketScore": breakdown["Market Demand"],
        "reasons": [
            "Suitable Soil",
            "Favorable Weather",
            "Good Market Demand"
        ]
    })


# -----------------------------
# Price Forecast
# -----------------------------
@app.route("/api/price-forecast", methods=["POST"])
def price_forecast():

    data = request.json

    crop = data.get("cropName")
    district = data.get("district")
    state = data.get("state")

    if not crop:
        return jsonify({"error": "Crop name required"}), 400

    result = predict_price(crop, district, state)

    return jsonify(result)


# -----------------------------
# Farmer Prediction History
# -----------------------------
@app.route("/api/history/<farmer_id>", methods=["GET"])
def get_history(farmer_id):

    predictions = db.collection("predictions") \
        .where("farmer_id", "==", farmer_id) \
        .stream()

    history = []

    for doc in predictions:
        data = doc.to_dict()
        data["id"] = doc.id
        history.append(data)

    # ✅ Sort by latest timestamp
    history.sort(key=lambda x: x["timestamp"], reverse=True)

    return jsonify(history)


# -----------------------------
# Run Server
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True)