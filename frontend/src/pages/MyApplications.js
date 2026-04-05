import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./MyApplications.css";

function MyApplications() {
  const navigate = useNavigate();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/applications/my")
      .then((res) => setApps(Array.isArray(res.data) ? res.data : []))
      .catch(() => setApps([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="myapps-loading">Loading applications...</div>;

  return (
    <div className="myapps-page">
      <div className="myapps-header">
        <button className="btn-ghost" onClick={() => navigate("/dashboard")}>← Back</button>
        <div>
          <div className="myapps-title">My Applications</div>
          <div className="myapps-count">{apps.length} application{apps.length !== 1 ? "s" : ""}</div>
        </div>
      </div>

      {apps.length === 0 ? (
        <div className="myapps-empty">
          <h3>No Applications Yet</h3>
          <p>You haven't applied for any jobs. Explore available roles and apply now.</p>
          <button className="btn-primary" onClick={() => navigate("/jobs")}>View Jobs</button>
        </div>
      ) : (
        <div className="myapps-grid">
          {apps.map((app) => (
            <div className="myapps-card" key={app._id}>
              <div className={`app-status-badge ${app.status}`}>{app.status}</div>
              <div className="app-job-title">{app.job?.title}</div>
              <div className="app-company">🏢 {app.job?.company}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;
