import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import mylogo from "../assets/mylogo.png";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [newCount, setNewCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/applications/all").then((res) => {
      setNewCount(res.data.filter((a) => a.status === "applied").length);
    }).catch(() => {});
  }, []);

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/", { replace: true });
  };

  const actions = [
    { icon: "➕", title: "Post New Job", desc: "Create a new job listing", path: "/admin/post-job" },
    { icon: "📁", title: "Reviewed Applications", desc: "View approved & rejected", path: "/admin/reviewed-applications" },
  ];

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dash-inner">

        <div className="admin-topbar">
          <div className="admin-brand">
            <img src={mylogo} alt="Logo" className="admin-logo" />
            <div className="admin-brand-text">
              <h3>Admin Panel</h3>
              <span>Placement Portal</span>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>

        <div className="admin-alert-banner">
          <div className="alert-left">
            <h2>🔔 Pending Applications</h2>
            <div className="alert-count">{newCount}</div>
            <div className="alert-label">applications awaiting review</div>
          </div>
          <button className="btn-primary" onClick={() => navigate("/admin/received-applications")}>
            Review Now →
          </button>
        </div>

        <div className="admin-action-grid">
          {actions.map((a) => (
            <div key={a.path} className="admin-action-card" onClick={() => navigate(a.path)}>
              <span className="action-icon">{a.icon}</span>
              <div className="action-text">
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
              <span className="action-arrow">→</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
