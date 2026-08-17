import React, { useState } from "react";

function RightPanel({ onLoginSuccess }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("admin");
  const [password, setPassword] = useState("123");
  const [rememberMe, setRememberMe] = useState(true);

  const handleCredentialsSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    <div className="right-panel-container">
      {/* Brand Header */}
      <div className="brand-header">
        <div className="brand-logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="4" ry="4"></rect>
            <path d="M7 7h3v3H7zM14 7h3v3h-3zM7 14h3v3H7zM14 14h3v3h-3z"></path>
          </svg>
        </div>
        <span className="brand-name">Wizzo OCR</span>
      </div>

      <div className="welcome-title-group">
        <h1 className="welcome-title">Welcome Back</h1>
        <p className="welcome-subtitle">Please enter your details to access your account.</p>
      </div>

      {/* Credentials Form */}
      <form className="login-form" onSubmit={handleCredentialsSubmit}>
        <div className="form-group">
          <label className="input-label">Username or Email</label>
          <div className="input-wrapper">
            <svg className="input-icon left-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <input
              type="text"
              className="custom-input"
              placeholder="Username or Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="input-label">Password</label>
          <div className="input-wrapper">
            <svg className="input-icon left-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <input
              type={showPassword ? "text" : "password"}
              className="custom-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="form-row-remember">
          <label className="remember-checkbox-label">
            <input
              type="checkbox"
              className="custom-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember Me</span>
          </label>
          <a href="#forgot" className="forgot-link">Forgot Password?</a>
        </div>

        <button type="submit" className="login-submit-btn">
          <span>Login to Dashboard</span>
          <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </form>

      {/* Footer Section */}
      <div className="right-panel-footer">
        <p className="account-help-text">
          Don't have an account? <a href="#contact" className="admin-link">Contact Administrator</a>
        </p>

        <div className="version-info">
          <span>V1.2.0 ENTERPRISE</span>
          <span className="dot">•</span>
          <span>SECURE SSL</span>
        </div>
      </div>
    </div>
  );
}

export default RightPanel;