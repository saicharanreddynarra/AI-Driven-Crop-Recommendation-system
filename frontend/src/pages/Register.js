import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_BASE from "../api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    try {

      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        })
      });

      const data = await response.json();

      if (data.status === "success") {

        alert("Account created successfully!");

        navigate("/");

      } else {

        alert("Registration failed");

      }

    } catch (error) {

      console.error("Registration error:", error);
      alert("Server error. Please try again.");

    }

  };

  return (
    <div className="auth-container">

      <div className="auth-card" data-testid="register-page">

        <div className="auth-logo">
          <div className="auth-logo-icon">🌱</div>
          <h1>Join AgriConnect</h1>
          <p>Start your smart farming journey</p>
        </div>

        <form onSubmit={handleSubmit} data-testid="register-form">

          <div className="form-group">
            <label className="form-label">👤 Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({
                ...formData,
                name: e.target.value
              })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">📧 Email Address</label>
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
            />
          </div>

          <div className="form-group">
            <label className="form-label">📱 Phone Number</label>
            <input
              type="tel"
              className="form-input"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={(e) => setFormData({
                ...formData,
                phone: e.target.value
              })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">🔒 Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Create a password"
              value={formData.password}
              onChange={(e) => setFormData({
                ...formData,
                password: e.target.value
              })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">🔒 Confirm Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({
                ...formData,
                confirmPassword: e.target.value
              })}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
          >
            🌾 Create Account
          </button>

        </form>

        <div className="auth-link">
          Already have an account? <Link to="/">Login here</Link>
        </div>

      </div>

    </div>
  );
}

export default Register;