import { useState } from "react";
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";

import "./AuthPage.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function AuthPage({
  theme = "dark",
  onAuthSuccess,
  onBack
}) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const endpoint = isSignup
        ? "/api/auth/signup"
        : "/api/auth/login";

      const body = isSignup
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid response from server.");
      }

      // Save authentication token
      sessionStorage.setItem("evidentra-token", data.token);
      localStorage.removeItem("evidentra-token");

      // Save logged-in user details
      sessionStorage.setItem(
        "evidentra-user",
        JSON.stringify(data.user)
      );
      localStorage.removeItem("evidentra-user");

      // Notify App.jsx about successful authentication
      onAuthSuccess(data.user);

    } catch (err) {
      setError(
        err.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsSignup((previous) => !previous);
    setError("");
    setPassword("");
  };

  return (
    <div className={`auth-page ${theme === "light" ? "auth-light" : "auth-dark"}`}>
      
      {/* BACKGROUND EFFECTS */}
      <div className="auth-bg-glow glow-1" />
      <div className="auth-bg-glow glow-2" />
      <div className="auth-bg-grid" />

      {/* NAVBAR */}
      <header className="auth-navbar">
        <button
          className="auth-brand"
          onClick={onBack}
          type="button"
          aria-label="Evidentra AI Home"
        >
          <img
            className="auth-brand-image"
            src={theme === "light"
              ? "/images/evidentra-wordmark-light.png"
              : "/images/evidentra-wordmark.png"}
            alt="Evidentra Decision Intelligence"
          />
        </button>

        <button
          className="auth-back-button"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </button>
      </header>

      {/* MAIN LAYOUT */}
      <main className="auth-main-layout">
        
        {/* BRAND SIDEBAR / VALUE PROPOSITION (Hidden on mobile) */}
        <div className="auth-info-panel">
          <div className="auth-info-badge">
            <Sparkles size={13} />
            <span>AI Decision Intelligence Engine</span>
          </div>

          <h2>
            Evidence-Driven <br />
            <span className="text-gradient">Verified Decisions.</span>
          </h2>

          <p className="auth-info-lead">
            Evidentra AI cross-references policy guidelines, records, and uploaded evidence to produce explainable, compliant, and trustworthy decisions in minutes.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <div className="feature-icon-box">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <h4>Multi-Document Correlation</h4>
                <p>Synthesize and cross-check multiple files instantly.</p>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="feature-icon-box">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <h4>Explainable AI Logic</h4>
                <p>Every outcome mapped to clear supporting evidence.</p>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="feature-icon-box">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <h4>Secure Workspace Protection</h4>
                <p>Enterprise-grade encryption and privacy controls.</p>
              </div>
            </div>
          </div>

          <div className="auth-info-footer">
            <div className="live-pulse-container">
              <span className="live-pulse" />
              <span>System Operational · SOC2 Certified</span>
            </div>
          </div>
        </div>

        {/* AUTH FORM CARD CONTAINER */}
        <div className="auth-form-panel">
          <div className="auth-card">
            
            <div className="auth-icon">
              <Sparkles size={24} />
            </div>

            <div className="auth-heading">
              <span className="auth-eyebrow">
                {isSignup ? "GET STARTED" : "WELCOME BACK"}
              </span>

              <h1>
                {isSignup
                  ? "Create your account"
                  : "Sign in to Evidentra"}
              </h1>

              <p>
                {isSignup
                  ? "Create an account to start analyzing documents intelligently."
                  : "Sign in to continue to your Evidentra AI workspace."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* NAME FIELD */}
              {isSignup && (
                <div className="auth-form-group">
                  <label htmlFor="auth-name">Full Name</label>
                  <div className="auth-input-wrapper">
                    <User size={18} className="input-icon" />
                    <input
                      id="auth-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      autoComplete="name"
                    />
                  </div>
                </div>
              )}

              {/* EMAIL FIELD */}
              <div className="auth-form-group">
                <label htmlFor="auth-email">Email Address</label>
                <div className="auth-input-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input
                    id="auth-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* PASSWORD FIELD */}
              <div className="auth-form-group">
                <label htmlFor="auth-password">Password</label>
                <div className="auth-input-wrapper">
                  <Lock size={18} className="input-icon" />
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                    autoComplete={isSignup ? "new-password" : "current-password"}
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {isSignup && (
                  <small className="auth-hint">
                    Password must contain at least 8 characters.
                  </small>
                )}
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="auth-error" role="alert">
                  <span className="error-dot" />
                  <span>{error}</span>
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="auth-submit-button"
                disabled={loading}
              >
                <span>
                  {loading
                    ? "Authenticating..."
                    : isSignup
                      ? "Create Account"
                      : "Sign In to Workspace"}
                </span>
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>

            {/* SWITCH LOGIN / SIGNUP */}
            <div className="auth-switch">
              <span>
                {isSignup ? "Already have an account?" : "Don't have an account?"}
              </span>
              <button
                type="button"
                onClick={switchMode}
                className="switch-btn"
              >
                {isSignup ? "Sign In" : "Create an Account"}
              </button>
            </div>

            {/* SECURITY MESSAGE */}
            <div className="auth-security">
              <ShieldCheck size={14} className="security-icon" />
              <span>Protected by enterprise-grade secure authentication.</span>
            </div>

          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="auth-footer">
        <span>© 2026 Evidentra AI. Intelligent decisions, backed by evidence.</span>
      </footer>

    </div>
  );
}

export default AuthPage;