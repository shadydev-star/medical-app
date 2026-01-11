// src/pages/auth/Welcome.jsx
import { Link } from "react-router-dom";
import "../../styles/auth.css";

export default function Welcome() {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="app-name">MediConnect</h1>

        <p className="welcome-tagline">
          Your health, connected to the care you trust.
        </p>

        <div className="welcome-illustration">
          <span>🩺</span>
        </div>

        <div className="welcome-actions">
          <Link to="/signup" className="btn primary-btn">
            Get Started
          </Link>

          <Link to="/login" className="btn secondary-btn">
            I already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}
