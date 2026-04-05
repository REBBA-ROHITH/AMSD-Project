import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./ResetPassword.css";

function getStrength(pw) {
  if (!pw) return { level: 0, label: "", cls: "" };
  if (pw.length < 6) return { level: 1, label: "Weak", cls: "weak" };
  if (pw.length < 10 || !/[0-9]/.test(pw)) return { level: 2, label: "Medium", cls: "medium" };
  return { level: 3, label: "Strong", cls: "strong" };
}

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const strength = getStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await API.post(`/students/reset-password/${token}`, { password });
      setSuccess(true);
      setTimeout(() => navigate("/"), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed. The link may be expired.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-page">
      <div className="reset-card">
        <div className="reset-icon">🔑</div>
        <h2>Reset Password</h2>
        <p className="reset-desc">Choose a new password for your account.</p>

        {success ? (
          <>
            <div className="reset-success">
              ✅ Password reset successfully!<br />
              Redirecting to login in 3 seconds...
            </div>
            <div className="reset-back"><Link to="/">Go to Login →</Link></div>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="password-field-wrap">
              <input
                type={showPw ? "text" : "password"}
                placeholder="New password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button type="button" className="toggle-eye" onClick={() => setShowPw((p) => !p)}>
                {showPw ? "🙈" : "👁️"}
              </button>
            </div>

            {password && (
              <>
                <div className="strength-bar-wrap">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`strength-seg${i <= strength.level ? " " + strength.cls : ""}`} />
                  ))}
                </div>
                <div className={`strength-label ${strength.cls}`}>{strength.label}</div>
              </>
            )}

            <div className="password-field-wrap">
              <input
                type={showPw ? "text" : "password"}
                placeholder="Confirm new password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            {error && <div className="reset-error">{error}</div>}
          </form>
        )}

        <div className="reset-back">
          <Link to="/">← Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;