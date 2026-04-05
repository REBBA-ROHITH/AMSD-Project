import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminApplications.css";

function AdminReviewedApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/all");
      setApplications(res.data.filter((a) => a.status !== "applied"));
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchApplications(); }, []);

  const deleteApplication = async (id) => {
    try {
      await API.delete(`/applications/${id}`);
      fetchApplications();
    } catch { alert("Delete failed"); }
  };

  return (
    <div className="admin-apps-page">
      <div className="admin-apps-header">
        <button className="btn-ghost" onClick={() => navigate("/admin/dashboard")}>← Back</button>
        <div>
          <div className="admin-apps-title">Reviewed Applications</div>
          <div className="admin-apps-count">{applications.length} reviewed</div>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading">Loading...</div>
      ) : applications.length === 0 ? (
        <div className="admin-empty">
          <h3>Nothing Here Yet</h3>
          <p>No reviewed applications found.</p>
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
              <button className="btn-delete" onClick={() => deleteApplication(app._id)}>🗑 Delete Record</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminReviewedApplications;
