import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "soil_model.keras")

model = tf.keras.models.load_model(MODEL_PATH)

CLASS_NAMES = ["Alluvial", "Black", "Clay", "Red"]

def predict_soil(img_path):

    img = image.load_img(img_path, target_size=(128,128))
    img_array = image.img_to_array(img)

    img_array = img_array / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    preds = model.predict(img_array)

    class_index = np.argmax(preds)
    confidence = float(np.max(preds) * 100)

    soil_type = CLASS_NAMES[class_index]

    return soil_type, confidence