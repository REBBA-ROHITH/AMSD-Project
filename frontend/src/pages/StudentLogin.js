import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./StudentLogin.css";
import mylogo from "../assets/mylogo.png";
function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/students/login", {
        email,
        password,
      });

      localStorage.setItem("studentToken", res.data.token);

      // ✅ ROUTE EXISTS NOW
      navigate("/student/dashboard", { replace: true });
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="app-gradient student-login-page">
      <div className="student-login-card app-card">
        <img src={mylogo} alt="Site Logo" className="login-logo" />
        <h2>Student Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        {error && <p className="student-login-error">{error}</p>}

        <p>
          New student? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default StudentLogin;
