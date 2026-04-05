import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminApplications.css";

function AdminReceivedApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/all");
      setApplications(res.data.filter((a) => a.status === "applied"));
    } catch {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/applications/${id}/status`, { status });
      fetchApplications();
    } catch {
      alert("Failed to update status");
    }
  };

  return (
    <div className="admin-apps-page">
      <div className="admin-apps-header">
        <button className="btn-ghost" onClick={() => navigate("/admin/dashboard")}>
          ← Back
        </button>
        <div>
          <div className="admin-apps-title">Received Applications</div>
          <div className="admin-apps-count">{applications.length} pending</div>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading">Loading...</div>
      ) : applications.length === 0 ? (
        <div className="admin-empty">
          <h3>All Clear! 🎉</h3>
          <p>No pending applications to review.</p>
        </div>
      ) : (
        <div className="admin-apps-grid">
          {applications.map((app) => (
            <div className="admin-app-card" key={app._id}>

              {/* Top */}
              <div className="app-card-top">
                <div>
                  <div className="app-job-title">{app.job?.title || "Job Deleted"}</div>
                  <div className="app-company">🏢 {app.job?.company || "—"}</div>
                </div>
                <span className="status-pill applied">Pending</span>
              </div>

              <div className="app-card-divider" />

              {/* Student Details */}
              <div className="student-details">
                <div className="student-detail-row">
                  <strong>Name:</strong> {app.student?.name}
                </div>
                <div className="student-detail-row">
                  <strong>Email:</strong> {app.student?.email}
                </div>
                <div className="student-detail-row">
                  <strong>Dept:</strong> {app.student?.department?.toUpperCase()}
                </div>
                <div className="student-detail-row">
                  <strong>CGPA:</strong> {app.student?.cgpa}
                </div>

                {/* Resume */}
                {app.student?.resumePath && (
                  <div className="student-detail-row">
                    <strong>Resume:</strong>
                    <a
                      href={`http://localhost:5000/uploads/resumes/${app.student.resumePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="resume-view-btn"
                    >
                      📄 View Resume
                    </a>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="app-actions">
                <button
                  className="btn-approve"
                  onClick={() => updateStatus(app._id, "selected")}
                >
                  ✓ Select
                </button>
                <button
                  className="btn-reject"
                  onClick={() => updateStatus(app._id, "rejected")}
                >
                  ✗ Reject
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminReceivedApplications;