from firebase_service import db
import uuid

# Register farmer
def register_farmer(name, email, password):

    farmer_id = str(uuid.uuid4())

    db.collection("farmers").document(farmer_id).set({
        "name": name,
        "email": email,
        "password": password
    })

    return farmer_id


# Login farmer
def login_farmer(email, password):

    farmers = db.collection("farmers").stream()

    for farmer in farmers:

        data = farmer.to_dict()

        if data["email"] == email and data["password"] == password:

            return {
                "farmer_id": farmer.id,
                "name": data["name"]
            }

    return None