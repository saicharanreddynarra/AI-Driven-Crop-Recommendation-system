from firebase_service import db
from datetime import datetime
import pytz

india = pytz.timezone("Asia/Kolkata")

def save_prediction(data):

    db.collection("predictions").add({
        "farmer_id": data["farmer_id"],
        "district": data["district"],
        "season": data["season"],
        "soil_type": data["soil"],
        "best_crop": data["crop"],
        "price": data["price"],
        "timestamp": datetime.now(india)
    })


def get_history(farmer_id):

    docs = db.collection("predictions") \
        .where("farmer_id", "==", farmer_id) \
        .order_by("timestamp", direction="DESCENDING") \
        .stream()

    history = []

    for doc in docs:
        data = doc.to_dict()

        history.append({
            "date": data["timestamp"].strftime("%d/%m/%Y"),
            "district": data["district"],
            "season": data["season"],
            "soilType": data["soil_type"],
            "recommendedCrop": data["best_crop"]
        })

    return history