import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_BASE from "../api";

function Login({ setAuth, setFarmerData }) {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (data.status === "success") {

      // ✅ Save farmer info in local storage
      localStorage.setItem("farmer_id", data.farmer_id);
      localStorage.setItem("farmer_name", data.name);

      setAuth(true);

      setFarmerData(prev => ({
        ...prev,
        name: data.name,
        farmer_id: data.farmer_id
      }));

      navigate("/location");

    } else {

      alert("Invalid login");

    }

  };

  return (
    <div className="auth-container">

      <div className="auth-card" data-testid="login-page">

        <div className="auth-logo">
          <div className="auth-logo-icon">🌾</div>
          <h1>Smart Agriculture Dashboard</h1>
          <p>AI-Powered Crop Decision Support</p>
        </div>

        <form onSubmit={handleSubmit} data-testid="login-form">

          <div className="form-group">

            <label className="form-label">
              📧 Email Address
            </label>

            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({
                ...formData,
                email: e.target.value
              })}
              required
              data-testid="email-input"
            />

          </div>

          <div className="form-group">

            <label className="form-label">
              🔒 Password
            </label>

            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({
                ...formData,
                password: e.target.value
              })}
              required
              data-testid="password-input"
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            data-testid="login-submit-btn"
          >
            🚀 Login to Dashboard
          </button>

        </form>

        <div className="auth-link">
          New farmer? <Link to="/register">Create an account</Link>
        </div>

      </div>

    </div>
  );

}

export default Login;