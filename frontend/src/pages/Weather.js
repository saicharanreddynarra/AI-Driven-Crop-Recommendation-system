import Header from '../components/Header';
import ProgressSteps from '../components/ProgressSteps';
import FarmingTips from '../components/FarmingTips';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE from "../api";
function Weather({ farmerData, setFarmerData }) {
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {

  setIsLoading(true);

  try {
    const response = await fetch(`${API_BASE}/weather`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        district: farmerData.district
      })
    });

    const data = await response.json();

    console.log("Weather API Response:", data); // debugging

    setWeatherData(data);

    setFarmerData(prev => ({
      ...prev,
      weather: data
    }));

  } catch (error) {
    console.error("Weather fetch failed:", error);
  }

  setIsLoading(false);
};

  return (
    <div data-testid="weather-page">
      <Header farmerName={farmerData.name} />
      <ProgressSteps currentStep={4} />
      
      <div className="main-content">
        <div className="content-left">
          <div className="card">
            <div className="card-header">
              <span className="card-icon">☁</span>
              <div>
                <h2 className="card-title">Step 4: Weather Intelligence</h2>
                <p className="card-subtitle">Current conditions for {farmerData.district}</p>
              </div>
            </div>
            
            {isLoading ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{ fontSize: '3rem' }}>⏳</div>
                <p>Fetching weather data...</p>
              </div>
            ) : weatherData ? (
              <>
                <div className="weather-grid">
                  <div className="weather-card" data-testid="temperature-card">
                    <div className="weather-icon">🌡</div>
                    <div className="weather-value">{weatherData?.temperature ?? "--"}°C</div>
                    <div className="weather-label">Temperature</div>
                  </div>
                  
                  <div className="weather-card" data-testid="humidity-card">
                    <div className="weather-icon">💧</div>
                    <div className="weather-value">{weatherData?.humidity ?? "--"}%</div>
                    <div className="weather-label">Humidity</div>
                  </div>
                  
                  <div className="weather-card" data-testid="rainfall-card">
                    <div className="weather-icon">🌧</div>
                    <div className="weather-value">{weatherData.rainfall_mm ?? 0} mm</div>
                    <div className="weather-label">Rainfall Forecast</div>
                  </div>
                  
                  <div className="weather-card" data-testid="condition-card">
                    <div className="weather-icon">☁</div>
                    <div className="weather-value" style={{ fontSize: '1.3rem' }}>{weatherData?.condition ?? "--"}</div>
                    <div className="weather-label">Condition</div>
                  </div>
                </div>
                
                <button 
                  onClick={() => navigate('/best-crop')} 
                  className="btn btn-primary btn-full"
                  style={{ marginTop: '2rem' }}
                  data-testid="proceed-to-best-crop-btn"
                >
                  🌾 Get Best Crop Recommendation
                </button>
              </>
            ) : null}
          </div>
        </div>
        
        <div className="sidebar">
          <FarmingTips />
        </div>
      </div>
    </div>
  );
}

export default Weather;