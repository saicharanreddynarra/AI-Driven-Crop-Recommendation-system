from firebase_service import db

doc = db.collection("test").document("sample")

doc.set({
    "message": "Firebase connected successfully"
})

print("Data inserted")