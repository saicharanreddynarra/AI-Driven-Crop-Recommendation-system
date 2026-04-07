import Header from '../components/Header';
import ProgressSteps from '../components/ProgressSteps';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE from "../api";
import { useRef } from "react";
function BestCrop({ farmerData, setFarmerData,logout }) {

  const navigate = useNavigate();

  const [bestCropData, setBestCropData] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [alerts, setAlerts] = useState([]);



const hasRun = useRef(false);

useEffect(() => {

  if (hasRun.current) return;

  hasRun.current = true;

  calculateBestCrop();

}, []);

  const calculateBestCrop = async () => {

    setIsCalculating(true);

    const response = await fetch(`${API_BASE}/best-crop`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        // ✅ NEW (required for history saving)
        farmer_id: localStorage.getItem("farmer_id"),

        district: farmerData.district,
        season: farmerData.season,
        soilType: farmerData.soilType,
        weather: farmerData.weather,
        topCrops: farmerData.topCrops
      })
    });

    const data = await response.json();

    setBestCropData(data);

    setFarmerData(prev => ({
      ...prev,
      bestCrop: data
    }));

    setIsCalculating(false);
  };

  const cropIcons = {
    Rice: '🌾',
    Cotton: '🧵',
    Banana: '🍌',
    Wheat: '🌾',
    default: '🌱'
  };

  return (
    <div data-testid="best-crop-page">

      <Header farmerName={farmerData.name} logout={logout}/>
      <ProgressSteps currentStep={5} />

      <div className="main-content">

        <div className="content-left">

          {isCalculating ? (

            <div className="card" style={{ textAlign: 'center', padding: '5rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🤖</div>
              <h2>AI is calculating the best crop...</h2>
              <p style={{ color: 'var(--text-gray)', marginTop: '1rem' }}>
                Analyzing soil, weather, and market data
              </p>
            </div>

          ) : bestCropData ? (

            <>
              <div className="best-crop-highlight" data-testid="best-crop-result">

                <div className="best-crop-icon">
                  {cropIcons[bestCropData.cropName] || cropIcons.default}
                </div>

                <div className="best-crop-name">
                  {bestCropData.cropName}
                </div>

                <div className="best-crop-score">
                  AI Recommendation Score
                </div>

                <div className="score-bar">
                  <div
                    className="score-fill"
                    style={{ width: `${bestCropData.score}%` }}
                  >
                    {bestCropData.score}/100
                  </div>
                </div>

                <div className="reasons">
                  {bestCropData.reasons.map((reason, index) => (
                    <div key={index} className="reason-item">
                      <span>✔</span> {reason}
                    </div>
                  ))}
                </div>

              </div>


              {/* Score Breakdown */}

              <div className="card">

                <div className="card-header">
                  <span className="card-icon">📊</span>
                  <div>
                    <h2 className="card-title">Score Breakdown</h2>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: '1rem' }}>

                  {/* Soil */}

                  <div style={{ background: '#F5F5F5', padding: '1rem', borderRadius: '8px' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>🧪 Soil Suitability</span>
                      <strong>{bestCropData.soilScore}/40</strong>
                    </div>

                    <div style={{ background: '#E0E0E0', height: '8px', borderRadius: '4px' }}>
                      <div
                        style={{
                          background: 'var(--primary-green)',
                          width: `${(bestCropData.soilScore / 40) * 100}%`,
                          height: '100%',
                          borderRadius: '4px'
                        }}
                      ></div>
                    </div>

                  </div>


                  {/* Weather */}

                  <div style={{ background: '#F5F5F5', padding: '1rem', borderRadius: '8px' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>☁ Weather Suitability</span>
                      <strong>{bestCropData.weatherScore}/25</strong>
                    </div>

                    <div style={{ background: '#E0E0E0', height: '8px', borderRadius: '4px' }}>
                      <div
                        style={{
                          background: 'var(--primary-green)',
                          width: `${(bestCropData.weatherScore / 25) * 100}%`,
                          height: '100%',
                          borderRadius: '4px'
                        }}
                      ></div>
                    </div>

                  </div>


                  {/* Rainfall */}

                  <div style={{ background: '#F5F5F5', padding: '1rem', borderRadius: '8px' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>🌧 Rainfall Suitability</span>
                      <strong>{bestCropData.rainfallScore}/20</strong>
                    </div>

                    <div style={{ background: '#E0E0E0', height: '8px', borderRadius: '4px' }}>
                      <div
                        style={{
                          background: 'var(--primary-green)',
                          width: `${(bestCropData.rainfallScore / 20) * 100}%`,
                          height: '100%',
                          borderRadius: '4px'
                        }}
                      ></div>
                    </div>

                  </div>


                  {/* Market */}

                  <div style={{ background: '#F5F5F5', padding: '1rem', borderRadius: '8px' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>💰 Market Demand</span>
                      <strong>{bestCropData.marketScore}/15</strong>
                    </div>

                    <div style={{ background: '#E0E0E0', height: '8px', borderRadius: '4px' }}>
                      <div
                        style={{
                          background: 'var(--primary-green)',
                          width: `${(bestCropData.marketScore / 15) * 100}%`,
                          height: '100%',
                          borderRadius: '4px'
                        }}
                      ></div>
                    </div>

                  </div>

                </div>
              </div>


              {/* Alerts */}

              {alerts.length > 0 && alerts.map((alert, index) => (

                <div key={index} className="alert-card">

                  <div className="alert-header">
                    <span className="alert-icon">⚠</span>
                    <span className="alert-title">{alert.title}</span>
                  </div>

                  <div className="alert-content">
                    {alert.message}
                  </div>

                </div>

              ))}


              {/* Navigation Buttons */}

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginTop: '1rem'
              }}>

                <button
                  onClick={() => navigate('/price-forecast')}
                  className="btn btn-secondary"
                >
                  💰 View Price Forecast
                </button>

                <button
                  onClick={() => navigate('/history')}
                  className="btn btn-outline"
                >
                  📜 View History
                </button>

              </div>

            </>

          ) : null}

        </div>


        {/* Sidebar */}

        <div className="sidebar">

          <div className="card" style={{
            background: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)'
          }}>

            <div className="card-header">
              <span className="card-icon">📄</span>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.3rem' }}>
                  Your Inputs
                </h3>
              </div>
            </div>

            <div style={{ fontSize: '0.95rem', lineHeight: '2' }}>
              <p><strong>📍 District:</strong> {farmerData.district}</p>
              <p><strong>🌾 Season:</strong> {farmerData.season}</p>
              <p><strong>🧪 Soil Type:</strong> {farmerData.soilType}</p>
              <p><strong>🌡 Temperature:</strong> {farmerData.weather?.temperature}°C</p>
              <p><strong>💧 Humidity:</strong> {farmerData.weather?.humidity}%</p>
              <p><strong>🌧 Rainfall:</strong> {farmerData.weather?.rainfall_mm} mm</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BestCrop;