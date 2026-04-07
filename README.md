# AI-Driven Crop Recommendation System

## Project Title
AI-Driven Cloud-Based Regional and Seasonal Crop Recommendation System with Soil Analysis and Market Forecasting for Sustainable Agriculture

## Overview
This project is an intelligent agricultural decision support system that helps farmers choose the best crops based on region, season, soil type, and environmental conditions. It integrates Machine Learning, Deep Learning, and Time-Series Forecasting.

## Features
- Crop recommendation based on region, season
- Soil classification using Deep Learning (image-based)
- Best crop Prediction using soil type,weather and rainfall
- Crop price forecasting using time-series models
- Weather data integration using API
- Cloud-based data storage (Firebase/Firestore)
- Farmer dashboard with history and analytics

## Technologies Used
- Frontend: HTML, CSS, Javascript(React)
- Backend: Python, Flask
- Machine Learning: Scikit-learn
- Deep Learning: TensorFlow / Keras
- Time-Series Forecasting: ARIMA
- Database: Firebase Firestore
- APIs: Weather API (latitude & longitude based)

## System Architecture
Input:
- Soil data
- Weather data
- Rainfall
- Region

Processing:
- Crop Recommendation Model (ML)
- Soil Classification Model (DL)
- Price Forecasting Model

Output:
- Recommended crops
- Soil type
- Price trends
- Alerts

## Installation
1. Clone the repository
   git clone https://github.com/saicharanreddynarra/crop-recommendation-system.git

2. Navigate to project folder
   cd crop-recommendation-system

3. Install dependencies
   pip install -r requirements.txt

4. Run the application
   python app.py

## Modules
1. Crop Recommendation Module
2. Soil Classification Module
3. Best Crop Prediction Module
4. Price Forecasting Module
5. Farmer Dashboard

## Testing
- Functional testing for all modules
- Integration testing
- Edge case handling (missing API data handled using latitude & longitude)
- Performance optimization

## Results
- High accuracy in crop recommendation
- Efficient soil classification
- Reliable price forecasting
- Stable system performance

## Future Work
- Integration of IoT-based soil sensors
- Mobile application development
- Real-time satellite data integration
- Multi-language support
- Advanced AI models


## Dataset
- Crop Recommendation Dataset (Kaggle)
- Soil Image Dataset (Kaggle)
- Indian Agricultural Mandi Prices Dataset


## License
This project is for academic purposes only.
