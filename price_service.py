import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
import os
import numpy as np

# -----------------------------
# Load dataset
# -----------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(BASE_DIR, "datasets", "mandi_prices.csv")

df = pd.read_csv(DATA_PATH)

# Convert date column
df["Price Date"] = pd.to_datetime(df["Price Date"])

# Clean text columns
df["Commodity"] = df["Commodity"].str.strip()
df["District Name"] = df["District Name"].str.strip()
df["STATE"] = df["STATE"].str.strip()

# National fallback price
overall_avg_price = round(df["Modal_Price"].mean(), 2)


# -----------------------------
# Get realistic crop price range
# -----------------------------
def get_crop_price_range(crop_name):

    crop_df = df[df["Commodity"].str.lower() == crop_name.lower()]

    if len(crop_df) == 0:
        return 0, 10000

    prices = crop_df["Modal_Price"]

    min_price = prices.quantile(0.10)
    max_price = prices.quantile(0.90)

    return min_price, max_price


# -----------------------------
# Generate market insight
# -----------------------------
def generate_insight(crop_name, percent_change):

    crop = crop_name.capitalize()

    if percent_change > 5:
        return f"{crop} prices may increase significantly due to strong market demand."

    elif percent_change > 1:
        return f"{crop} prices may increase moderately in the coming weeks."

    elif percent_change < -5:
        return f"{crop} prices may decline due to increased supply in the market."

    else:
        return f"{crop} prices are expected to remain relatively stable."


# -----------------------------
# Price Forecast Function
# -----------------------------
def predict_price(crop_name, district=None, state=None, days=30):

    crop_name_lower = crop_name.lower()

    # -----------------------------
    # 1️⃣ District Data
    # -----------------------------
    crop_df = df[
        (df["Commodity"].str.lower() == crop_name_lower) &
        (df["District Name"].str.lower().str.strip() == str(district).lower().strip())
    ]

    data_level = "district"

    # -----------------------------
    # 2️⃣ State fallback
    # -----------------------------
    if len(crop_df) < 30 and state:

        crop_df = df[
            (df["Commodity"].str.lower() == crop_name_lower) &
            (df["STATE"].str.lower().str.strip() == state.lower().strip())
        ]

        data_level = "state"

    # -----------------------------
    # 3️⃣ National crop data
    # -----------------------------
    if len(crop_df) < 30:

        crop_df = df[
            df["Commodity"].str.lower() == crop_name_lower
        ]

        data_level = "national"

    # -----------------------------
    # If extremely small dataset
    # -----------------------------
    if len(crop_df) < 10:

        return {
            "current_price": overall_avg_price,
            "predicted_price": overall_avg_price,
            "confidence": 40,
            "data_level": "national",
            "trend": "stable",
            "change_percent": 0,
            "insight": "Insufficient crop data. Showing national average price."
        }

    # -----------------------------
    # Remove extreme outliers
    # -----------------------------
    q1 = crop_df["Modal_Price"].quantile(0.25)
    q3 = crop_df["Modal_Price"].quantile(0.75)

    iqr = q3 - q1

    crop_df = crop_df[
        (crop_df["Modal_Price"] >= q1 - 1.5 * iqr) &
        (crop_df["Modal_Price"] <= q3 + 1.5 * iqr)
    ]

    # -----------------------------
    # Daily price series
    # -----------------------------
    daily_price = (
        crop_df
        .groupby("Price Date")["Modal_Price"]
        .median()
        .sort_index()
    )

    series = daily_price

    # -----------------------------
    # ARIMA Model
    # -----------------------------
    try:

        model = ARIMA(series, order=(2,1,2))
        model_fit = model.fit()

        forecast = model_fit.forecast(steps=days)

        current_price = float(series.iloc[-1])

        # Use final forecast value instead of mean
        predicted_price = float(forecast.iloc[-1])

        # -----------------------------
        # Apply realistic crop range
        # -----------------------------
        min_price, max_price = get_crop_price_range(crop_name)

        predicted_price = max(min(predicted_price, max_price), min_price)

        # -----------------------------
        # Price change %
        # -----------------------------
        percent_change = ((predicted_price - current_price) / current_price) * 100

        # -----------------------------
        # Market trend
        # -----------------------------
        if percent_change > 1:
            trend = "increasing"
        elif percent_change < -1:
            trend = "decreasing"
        else:
            trend = "stable"

        # -----------------------------
        # Confidence calculation
        # -----------------------------
        volatility = series.std()
        mean_price = series.mean()

        confidence = max(50, min(95, int(100 - (volatility / mean_price) * 100)))

        insight = generate_insight(crop_name, percent_change)

    except:

        current_price = float(series.iloc[-1])
        predicted_price = current_price
        confidence = 60
        trend = "stable"
        percent_change = 0
        insight = "Market trend uncertain due to limited data."

    return {
        "current_price": round(current_price, 2),
        "predicted_price": round(predicted_price, 2),
        "confidence": confidence,
        "data_level": data_level,
        "trend": trend,
        "change_percent": round(percent_change, 2),
        "insight": insight
    }


# -----------------------------
# Market Price Availability Score
# -----------------------------
def price_availability_score(crop):

    available = ["Potato", "Onion", "Wheat", "Tomato", "Rice"]

    return 10 if crop in available else 4