import Header from '../components/Header';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE from "../api";
function PriceForecast({ farmerData }) {
  const navigate = useNavigate();
  const [priceData, setPriceData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchPriceForecast();
  }, []);

  const fetchPriceForecast = async () => {

  setIsLoading(true);   // START loading

  const response = await fetch(`${API_BASE}/price-forecast`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      cropName: farmerData.bestCrop.cropName,
      district: farmerData.district,
      state: farmerData.state
    })
  });

  const data = await response.json();

  const trend =
    data.predicted_price > data.current_price ? "increasing" : "decreasing";

  setPriceData({
    cropName: farmerData.bestCrop.cropName,
    currentPrice: data.current_price,
    forecastPrice: data.predicted_price,
    confidence: data.confidence,
    trend: trend
  });

  setIsLoading(false);   // STOP loading
};

  return (
    <div data-testid="price-forecast-page">
      <Header farmerName={farmerData.name} />
      
      <div style={{ padding: '2rem 3rem' }}>
        <div className="card" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="card-header">
            <span className="card-icon">📊</span>
            <div>
              <h2 className="card-title">Price Forecast</h2>
              <p className="card-subtitle">Next 30-day market prediction for {priceData?.cropName || 'your crop'}</p>
            </div>
          </div>
          
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem' }}>⏳</div>
              <p>Loading price forecast...</p>
            </div>
          ) : priceData ? (
            <>
              <div className="price-chart">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <div style={{ fontSize: '1rem', color: 'var(--text-gray)', marginBottom: '0.5rem' }}>Current Market Price</div>
                  <div className="price-value">₹ {priceData.currentPrice}<span style={{ fontSize: '1.2rem' }}>/quintal</span></div>
                </div>
                
                <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginBottom: '2rem' }}>
                  <div style={{ fontSize: '1rem', color: 'var(--text-gray)', marginBottom: '1rem', textAlign: 'center' }}>Expected Price (30 days)</div>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: '700', color: priceData.trend === 'increasing' ? '#4CAF50' : '#F44336' }}>
                      ₹ {priceData.forecastPrice}
                    </span>
                    <span style={{ fontSize: '1rem', color: 'var(--text-gray)' }}>/quintal</span>
                  </div>
                  <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <span style={{ 
                      display: 'inline-block',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '20px',
                      background: priceData.trend === 'increasing' ? '#E8F5E9' : '#FFEBEE',
                      color: priceData.trend === 'increasing' ? '#2E7D32' : '#C62828',
                      fontWeight: '600'
                    }}>
                      {priceData.trend === 'increasing' ? '↑' : '↓'} {priceData.trend === 'increasing' ? '+' : '-'}{Math.abs(((priceData.forecastPrice - priceData.currentPrice) / priceData.currentPrice * 100)).toFixed(1)}% {priceData.trend}
                    </span>
                  </div>
                </div>
                
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>Forecast Confidence</div>
                  <div style={{ fontSize: '2rem', fontWeight: '600', color: 'var(--primary-green)' }}>{priceData.confidence}%</div>
                </div>
              </div>
              
              <div className="alert-card" style={{ marginTop: '2rem' }}>
                <div className="alert-header">
                  <span className="alert-icon">💡</span>
                  <span className="alert-title">Market Insight</span>
                </div>
                <div className="alert-content">
                  Based on historical trends and current market conditions, {priceData.cropName} prices are expected to {priceData.trend === 'increasing' ? 'increase' : 'decrease'} over the next 30 days. This is a favorable time for cultivation.
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
                <button 
                  onClick={() => navigate('/history')} 
                  className="btn btn-outline"
                  data-testid="view-history-btn"
                >
                  📜 View History
                </button>
                <button 
                  onClick={() => navigate('/location')} 
                  className="btn btn-primary"
                  data-testid="new-recommendation-btn"
                >
                  🌱 New Recommendation
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default PriceForecast;