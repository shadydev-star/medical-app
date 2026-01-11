// src/pages/auth/Login.jsx
import { Link } from "react-router-dom";
import "../../styles/auth.css";

export default function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">
          Log in to access your healthcare dashboard.
        </p>

        <form className="auth-form">
          <input
            type="text"
            placeholder="Phone number or Email"
            className="auth-input"
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
          />

          <button className="btn primary-btn full-width">
            Log In
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/signup">Sign Up</Link>
        </p>

        <p className="auth-footer">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>
      </div>
    </div>
  );
}
