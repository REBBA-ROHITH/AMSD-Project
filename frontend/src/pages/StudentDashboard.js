import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import mylogo from "../assets/mylogo.png";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(() => {
    const saved = localStorage.getItem("studentData");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentData");
    navigate("/");
  };

  useEffect(() => {
    const token = localStorage.getItem("studentToken");
    if (!token) { navigate("/"); return; }

    API.get("/students/me").then((res) => {
      setStudent(res.data);
      localStorage.setItem("studentData", JSON.stringify(res.data));
    }).catch(() => navigate("/"));
  }, [navigate]);

  if (!student) return null;

  const cards = [
    { icon: "💼", title: "Explore Jobs", desc: "Browse opportunities matching your profile.", path: "/jobs" },
    { icon: "📋", title: "My Applications", desc: "Track the status of your applied roles.", path: "/applications" },
    { icon: "👤", title: "My Profile", desc: "Keep your academic details and skills updated.", path: "/profile", full: true },
  ];

  return (
    <div className="student-dashboard-page">
      <div className="dashboard-container">

        <div className="dash-topbar">
          <div className="dash-brand">
            <img src={mylogo} alt="Logo" className="dash-logo" />
            <div className="dash-brand-text">
              <h3>Placement Portal</h3>
            </div>
          </div>
          <div className="dash-topbar-actions">
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>

        <div className="welcome-banner">
          <h1>Welcome back, <span>{student.name}</span> 👋</h1>
          <p>Explore your current placement opportunities.</p>
        </div>

        <div className="dash-grid">
          {cards.map((c) => (
            <div key={c.path} className={`dash-card${c.full ? " full" : ""}`} onClick={() => navigate(c.path)}>
              <span className="dash-card-icon">{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <span className="dash-card-arrow">→</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;
