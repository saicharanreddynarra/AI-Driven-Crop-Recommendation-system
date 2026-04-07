import Header from '../components/Header';
import ProgressSteps from '../components/ProgressSteps';
import FarmingTips from '../components/FarmingTips';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE from "../api";

function LocationSelection({ farmerData, setFarmerData }) {
  const navigate = useNavigate();

  const [district, setDistrict] = useState('');
  const [season, setSeason] = useState('');

  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/districts`)
      .then(res => res.json())
      .then(data => setDistricts(data))
      .catch(err => console.error("Failed to load districts", err));
  }, []);

  // TODO: Fetch districts from Flask backend
  
  

  const seasons = ['Kharif', 'Rabi', 'Zaid', 'Summer', 'Winter'];

  const handleRecommend = async () => {

  if (!district || !season) {
    alert("Please select district and season");
    return;
  }

  const response = await fetch(`${API_BASE}/top-crops`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ district, season })
  });

  const data = await response.json();

  setFarmerData(prev => ({
    ...prev,
    district,
    season,
    topCrops: data.crops
  }));

  navigate("/top-crops");
};

  return (
    <div data-testid="location-page">
      <Header farmerName={farmerData.name} />
      <ProgressSteps currentStep={1} />
      
      <div className="main-content">
        <div className="content-left">
          <div className="card">
            <div className="card-header">
              <span className="card-icon">📍</span>
              <div>
                <h2 className="card-title">Step 1: Select Farm Location</h2>
                <p className="card-subtitle">Choose your district and farming season</p>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  📍 District
                </label>
                <select
                  className="form-select"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  data-testid="district-select"
                >
                  <option value="">Select District</option>
                  {districts.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">
                  🌾 Season
                </label>
                <select
                  className="form-select"
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  data-testid="season-select"
                >
                  <option value="">Select Season</option>
                  {seasons.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {district && season && (
              <div className="selection-display">
                <p>Selected: {district}, {season}</p>
              </div>
            )}
            
            <button 
              onClick={handleRecommend} 
              className="btn btn-primary btn-full"
              style={{ marginTop: '1.5rem' }}
              data-testid="recommend-crops-btn"
            >
              🌾 Recommend Crops
            </button>
          </div>
        </div>
        
        <div className="sidebar">
          <FarmingTips />
        </div>
      </div>
    </div>
  );
}

export default LocationSelection;