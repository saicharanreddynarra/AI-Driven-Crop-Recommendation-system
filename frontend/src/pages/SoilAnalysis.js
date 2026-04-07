import Header from '../components/Header';
import ProgressSteps from '../components/ProgressSteps';
import FarmingTips from '../components/FarmingTips';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE from "../api";
function SoilAnalysis({ farmerData, setFarmerData }) {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [soilResult, setSoilResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setSoilResult(null);
    }
  };

  const analyzeSoil = async () => {

  if (!selectedFile) {
    alert("Upload soil image first");
    return;
  }

  const formData = new FormData();
  formData.append("soil_image", selectedFile);

  const response = await fetch(`${API_BASE}/predict-soil`, {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  const result = {
    soilType: data.soil_type,
    confidence: data.confidence
  };

  setSoilResult(result);

  setFarmerData(prev => ({
    ...prev,
    soilType: result.soilType
  }));
};

  return (
    <div data-testid="soil-analysis-page">
      <Header farmerName={farmerData.name} />
      <ProgressSteps currentStep={3} />
      
      <div className="main-content">
        <div className="content-left">
          <div className="card">
            <div className="card-header">
              <span className="card-icon">🧪</span>
              <div>
                <h2 className="card-title">Step 3: Soil Analysis</h2>
                <p className="card-subtitle">Upload your soil image for AI classification</p>
              </div>
            </div>
            
            <div 
              className="upload-area" 
              onClick={() => document.getElementById('soil-upload').click()}
              data-testid="upload-area"
            >
              <div className="upload-icon">📷</div>
              <div className="upload-text">Click to upload soil image</div>
              <div className="upload-subtext">Supports JPG, PNG (Max 5MB)</div>
              <input
                id="soil-upload"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileSelect}
                data-testid="file-input"
              />
            </div>
            
            {previewUrl && (
              <div className="image-preview">
                <img src={previewUrl} alt="Soil preview" className="preview-img" data-testid="preview-image" />
              </div>
            )}
            
            {soilResult && (
              <div className="soil-result" data-testid="soil-result">
                <div className={`soil-badge soil-${soilResult.soilType}`}>
                  Detected Soil: {soilResult.soilType} Soil
                </div>
                <div className="confidence">Confidence: {soilResult.confidence}%</div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button 
                onClick={analyzeSoil} 
                className="btn btn-secondary btn-full"
                disabled={isAnalyzing}
                data-testid="analyze-soil-btn"
              >
                {isAnalyzing ? '⏳ Analyzing...' : '🤖 Analyze Soil'}
              </button>
              
              {soilResult && (
                <button 
                  onClick={() => navigate('/weather')} 
                  className="btn btn-primary btn-full"
                  data-testid="proceed-to-weather-btn"
                >
                  ☁ Check Weather
                </button>
              )}
            </div>
          </div>
        </div>
        
        <div className="sidebar">
          <FarmingTips />
        </div>
      </div>
    </div>
  );
}

export default SoilAnalysis;