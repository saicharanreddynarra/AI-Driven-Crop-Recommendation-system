import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';

import Login from './pages/Login';
import Register from './pages/Register';
import LocationSelection from './pages/LocationSelection';
import TopCrops from './pages/TopCrops';
import SoilAnalysis from './pages/SoilAnalysis';
import Weather from './pages/Weather';
import BestCrop from './pages/BestCrop';
import PriceForecast from './pages/PriceForecast';
import History from './pages/History';

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [farmerData, setFarmerData] = useState({
    farmer_id: '',
    name: '',
    district: '',
    season: '',
    topCrops: [],
    soilType: '',
    weather: {},
    bestCrop: {},
    priceData: []
  });

  // ✅ Restore login after refresh
  useEffect(() => {

    const farmerId = localStorage.getItem("farmer_id");
    const farmerName = localStorage.getItem("farmer_name");

    if (farmerId) {

      setIsAuthenticated(true);

      setFarmerData(prev => ({
        ...prev,
        farmer_id: farmerId,
        name: farmerName
      }));

    }

  }, []);


  // ✅ Logout Function
  const logout = () => {

    localStorage.removeItem("farmer_id");
    localStorage.removeItem("farmer_name");

    setIsAuthenticated(false);

    setFarmerData({
      farmer_id: '',
      name: '',
      district: '',
      season: '',
      topCrops: [],
      soilType: '',
      weather: {},
      bestCrop: {},
      priceData: []
    });

  };


  return (

    <div className="App">

      <BrowserRouter>

        <Routes>

          {/* Login */}
          <Route
            path="/"
            element={
              <Login
                setAuth={setIsAuthenticated}
                setFarmerData={setFarmerData}
              />
            }
          />

          {/* Register */}
          <Route
            path="/register"
            element={<Register />}
          />

          {/* Location */}
          <Route
            path="/location"
            element={
              isAuthenticated
                ? <LocationSelection farmerData={farmerData} setFarmerData={setFarmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

          {/* Top Crops */}
          <Route
            path="/top-crops"
            element={
              isAuthenticated
                ? <TopCrops farmerData={farmerData} setFarmerData={setFarmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

          {/* Soil */}
          <Route
            path="/soil-analysis"
            element={
              isAuthenticated
                ? <SoilAnalysis farmerData={farmerData} setFarmerData={setFarmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

          {/* Weather */}
          <Route
            path="/weather"
            element={
              isAuthenticated
                ? <Weather farmerData={farmerData} setFarmerData={setFarmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

          {/* Best Crop */}
          <Route
            path="/best-crop"
            element={
              isAuthenticated
                ? <BestCrop farmerData={farmerData} setFarmerData={setFarmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

          {/* Price Forecast */}
          <Route
            path="/price-forecast"
            element={
              isAuthenticated
                ? <PriceForecast farmerData={farmerData} setFarmerData={setFarmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

          {/* History */}
          <Route
            path="/history"
            element={
              isAuthenticated
                ? <History farmerData={farmerData} logout={logout} />
                : <Navigate to="/" />
            }
          />

        </Routes>

      </BrowserRouter>

    </div>

  );

}

export default App;