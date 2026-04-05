import React, { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await API.post("/students/forgot-password", { email });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <div className="forgot-icon">🔐</div>
        <h2>Forgot Password?</h2>
        <p className="forgot-desc">
          Enter your registered email address and we'll send you a link to reset your password.
        </p>

        {!success ? (
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Registered email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              {loading ? "Sending link..." : "Send Reset Link"}
            </button>
          </form>
        ) : (
          <div className="forgot-success">
            ✅ If <strong>{email}</strong> is registered with us, you'll receive a reset link shortly.<br/><br/>
            Please check your inbox (and spam folder).
          </div>
        )}

        {error && <div className="forgot-error">{error}</div>}

        <div className="forgot-back">
          <Link to="/">← Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;