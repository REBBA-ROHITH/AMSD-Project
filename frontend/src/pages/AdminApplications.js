import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminApplications.css";

function AdminApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/all");
      setApplications(res.data);
    } catch { alert("Failed to load applications"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchApplications(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/applications/${id}/status`, { status });
      fetchApplications();
    } catch { alert("Failed to update status"); }
  };

  return (
    <div className="admin-apps-page">
      <div className="admin-apps-header">
        <button className="btn-ghost" onClick={() => navigate("/admin/dashboard")}>← Back</button>
        <div>
          <div className="admin-apps-title">All Applications</div>
          <div className="admin-apps-count">{applications.length} total</div>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading">Loading...</div>
      ) : applications.length === 0 ? (
        <div className="admin-empty">
          <h3>No Applications</h3>
          <p>No applications found yet.</p>
        </div>
      ) : (
        <div className="admin-apps-grid">
          {applications.map((app) => (
            <div className="admin-app-card" key={app._id}>
              <div className="app-card-top">
                <div>
                  <div className="app-job-title">{app.job?.title || "Job Deleted"}</div>
                  <div className="app-company">🏢 {app.job?.company || "—"}</div>
                </div>
                <span className={`status-pill ${app.status}`}>{app.status}</span>
              </div>
              <div className="app-card-divider" />
              <div className="student-details">
                <div className="student-detail-row"><strong>Name:</strong> {app.student?.name}</div>
                <div className="student-detail-row"><strong>Email:</strong> {app.student?.email}</div>
                <div className="student-detail-row"><strong>Dept:</strong> {app.student?.department?.toUpperCase()}</div>
                <div className="student-detail-row"><strong>CGPA:</strong> {app.student?.cgpa}</div>
              </div>
              {app.status === "applied" && (
                <div className="app-actions">
                  <button className="btn-approve" onClick={() => updateStatus(app._id, "selected")}>✓ Select</button>
                  <button className="btn-reject"  onClick={() => updateStatus(app._id, "rejected")}>✗ Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminApplications;
