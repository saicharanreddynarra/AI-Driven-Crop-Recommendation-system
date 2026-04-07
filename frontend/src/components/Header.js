import { Link, useNavigate } from 'react-router-dom';

function Header({ farmerName, logout }) {

  const navigate = useNavigate();

  const handleLogout = () => {

    if (logout) {
      logout();
    }

    navigate("/");

  };

  return (

    <header className="agri-header" data-testid="app-header">

      <div className="header-left">

        <div className="header-icon">🌾</div>

        <div className="header-title">
          <h1>Smart Agriculture Dashboard</h1>
          <p className="header-subtitle">
            AI-Powered Crop Decision Support
          </p>
        </div>

      </div>


      <div className="header-right">

        <Link
          to="/history"
          className="header-btn"
          data-testid="history-btn"
        >
          📜 History
        </Link>


        <div className="farmer-info" data-testid="farmer-info">
          <span>👨‍🌾</span>
          <span>{farmerName || 'Farmer'}</span>
        </div>


        {/* Logout Button */}
        <button
          className="header-btn logout-btn"
          onClick={handleLogout}
          data-testid="logout-btn"
        >
          🚪 Logout
        </button>

      </div>

    </header>

  );

}

export default Header;