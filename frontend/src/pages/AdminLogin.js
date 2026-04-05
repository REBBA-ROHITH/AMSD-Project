import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";


function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/admin/login", { email, password });
      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin/dashboard");
    } catch {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="app-gradient admin-login-page">
  <div className=" app-card admin-login-card">
    <h2>Admin Login</h2>

    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Admin Email"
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

    {error && <div className="admin-login-error">{error}</div>}
  </div>
</div>

  );
}

export default AdminLogin;
