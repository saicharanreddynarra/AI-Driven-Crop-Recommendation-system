import Header from '../components/Header';
import ProgressSteps from '../components/ProgressSteps';
import FarmingTips from '../components/FarmingTips';
import { useNavigate } from 'react-router-dom';

function TopCrops({ farmerData }) {
  const navigate = useNavigate();

  const cropIcons = {
    'Rice': '🌾',
    'Cotton': '🧵',
    'Banana': '🍌',
    'Wheat': '🌾',
    'Sugarcane': '🎋',
    'default': '🌱'
  };

  return (
    <div data-testid="top-crops-page">
      <Header farmerName={farmerData.name} />
      <ProgressSteps currentStep={2} />
      
      <div className="main-content">
        <div className="content-left">
          <div className="card">
            <div className="card-header">
              <span className="card-icon">🌾</span>
              <div>
                <h2 className="card-title">Step 2: Top Crop Recommendations</h2>
                <p className="card-subtitle">Based on {farmerData.district} district and {farmerData.season} season</p>
              </div>
            </div>
            
            <div className="crop-cards">
              {farmerData.topCrops && farmerData.topCrops.map((crop, index) => (
                <div key={index} className="crop-card" data-testid={`crop-card-${index}`}>
                  <div className="crop-icon">{cropIcons[crop.name] || cropIcons.default}</div>
                  <div className="crop-name">{crop.name}</div>
                  <div className="crop-type">{crop.type}</div>
                  <span className="crop-yield">Yield: {crop.yield}</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => navigate('/soil-analysis')} 
              className="btn btn-primary btn-full"
              style={{ marginTop: '2rem' }}
              data-testid="proceed-to-soil-btn"
            >
              🧪 Proceed to Soil Analysis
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

export default TopCrops;