// src/pages/auth/Signup.jsx
import { Link } from "react-router-dom";
import "../../styles/auth.css";

export default function Signup() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create your account</h2>

        <p className="auth-subtitle">
          Let’s get you connected to trusted healthcare.
        </p>

        <form className="auth-form">
          <input
            type="text"
            placeholder="Full name"
            className="auth-input"
          />

          <input
            type="tel"
            placeholder="Phone number"
            className="auth-input"
          />

          <input
            type="email"
            placeholder="Email (optional)"
            className="auth-input"
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
          />

          <button className="btn primary-btn full-width">
            Continue
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
