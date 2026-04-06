import requests
import os

# -------------------------------
# 🔑 API KEY
# -------------------------------
API_KEY = os.getenv("OPENWEATHER_API_KEY")


# -------------------------------
# 📍 Get Latitude & Longitude
# -------------------------------
def get_coordinates(district):
    district = district.strip()

    if district.lower() == "jangoan":
        district = "Jangaon"

    try:
        url = f"http://api.openweathermap.org/geo/1.0/direct?q={district},IN&limit=1&appid={API_KEY}"
        response = requests.get(url)
        data = response.json()

        if len(data) == 0:
            return None, None

        lat = data[0]["lat"]
        lon = data[0]["lon"]

        return lat, lon

    except:
        return None, None


# -------------------------------
# 🌦 Get current weather
# -------------------------------
def get_current_weather(district):

    try:
        lat, lon = get_coordinates(district)

        if lat is None:
            return {"error": "Weather data not available"}

        url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric"

        response = requests.get(url)
        data = response.json()

        if response.status_code != 200:
            return {"error": "Weather data not available"}

        weather_info = {
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "condition": data["weather"][0]["main"],
            "description": data["weather"][0]["description"]
        }

        return weather_info

    except Exception as e:
        return {"error": str(e)}


# -------------------------------
# 🌧 Get rainfall forecast (next 5 days)
# -------------------------------
def get_rainfall_forecast(district):

    try:
        lat, lon = get_coordinates(district)

        if lat is None:
            return {"rainfall_mm": 0, "rain_probability": 0}

        url = f"https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API_KEY}&units=metric"

        response = requests.get(url)
        data = response.json()

        if response.status_code != 200:
            return {"rainfall_mm": 0, "rain_probability": 0}

        total_rain = 0
        rain_count = 0

        for item in data["list"]:
            if "rain" in item:
                rain_volume = item["rain"].get("3h", 0)
                total_rain += rain_volume
                rain_count += 1

        avg_rainfall = round(total_rain / rain_count, 2) if rain_count > 0 else 0

        rain_probability = 0
        for item in data["list"]:
            rain_probability += item.get("pop", 0)

        rain_probability = round((rain_probability / len(data["list"])) * 100, 2)

        return {
            "rainfall_mm": avg_rainfall if avg_rainfall > 0 else 0,
            "rain_probability": rain_probability
        }

    except:
        return {
            "rainfall_mm": 0,
            "rain_probability": 0
        }


# -------------------------------
# 🌍 Combined weather data
# -------------------------------
def get_weather_data(district):

    current = get_current_weather(district)
    rainfall = get_rainfall_forecast(district)

    if "error" in current:
        return current

    combined = {
        "temperature": current["temperature"],
        "humidity": current["humidity"],
        "condition": current["condition"],
        "description": current["description"],
        "rainfall_mm": rainfall["rainfall_mm"],
        "rain_probability": rainfall["rain_probability"]
    }

    return combined