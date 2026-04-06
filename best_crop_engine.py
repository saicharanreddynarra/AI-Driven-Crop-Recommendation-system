# Intelligent crop selection engine

def predict_best_crop(top_crops, soil_type, weather_data):

    soil_scores_map = {
        "alluvial": {
            "Rice": 9, "Sugarcane": 8, "Wheat": 8, "Cotton": 6, "Maize": 7
        },
        "black": {
            "Cotton": 9, "Sugarcane": 8, "Soybean": 7, "Wheat": 6
        },
        "red": {
            "Groundnut": 9, "Millets": 8, "Pulses": 8, "Cotton": 7
        },
        "clay": {
            "Rice": 9, "Paddy": 9, "Sugarcane": 7
        }
    }


    # Weather scoring
    def weather_score(temp, humidity):

        score = 0

        if 22 <= temp <= 32:
            score += 6
        elif 18 <= temp <= 36:
            score += 4
        else:
            score += 2

        if 40 <= humidity <= 80:
            score += 6
        else:
            score += 3

        return score  # max 12


    # Rainfall scoring
    def rainfall_score(rainfall):

        if rainfall > 30:
            return 8
        elif rainfall > 15:
            return 6
        elif rainfall > 5:
            return 4
        else:
            return 1


    # Market demand
    def market_score(crop):

        high_demand = ["Rice","Wheat","Cotton","Sugarcane","Onion","Potato"]

        return 6 if crop in high_demand else 3


    scores = {}
    breakdown = {}

    temp = weather_data.get("temperature", 28)
    humidity = weather_data.get("humidity", 50)
    rainfall = weather_data.get("rainfall_mm", 0)

    for crop in top_crops:

        # -------- Soil scoring (max 40)
        soil_raw = soil_scores_map.get(soil_type, {}).get(crop, 2)
        soil_score = round((soil_raw / 9) * 40)


        # -------- Weather (max 25)
        w_raw = weather_score(temp, humidity)
        w_score = round((w_raw / 12) * 25)


        # -------- Rainfall (max 20)
        r_raw = rainfall_score(rainfall)
        r_score = round((r_raw / 8) * 20)


        # -------- Market (max 15)
        m_raw = market_score(crop)
        m_score = round((m_raw / 6) * 15)


        total = soil_score + w_score + r_score + m_score

        scores[crop] = total

        breakdown[crop] = {
            "Soil Suitability": soil_score,
            "Weather Suitability": w_score,
            "Rainfall Suitability": r_score,
            "Market Demand": m_score,
            "Total Score": total
        }

    best_crop = max(scores, key=scores.get)

    return best_crop, breakdown[best_crop]