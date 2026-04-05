import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Jobs.css";

function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const student = JSON.parse(localStorage.getItem("studentData"));
    Promise.all([
      API.get("/jobs"),
      API.get("/applications/my"),
    ]).then(([jobsRes, appsRes]) => {
      const filtered = jobsRes.data.filter((job) => {
        const cgpaOk = Number(student?.cgpa) >= Number(job.minCGPA);
        const deptOk = job.eligibleDepartments.map(d => d.toLowerCase()).includes(student?.department?.toLowerCase());
        const skillOk = !job.requiredSkills?.length ||
          student?.skills?.some(s => job.requiredSkills.map(r => r.toLowerCase()).includes(s.toLowerCase()));
        return cgpaOk && deptOk && skillOk;
      });
      setJobs(filtered);
      setAppliedJobs(appsRes.data.map(a => a.job?._id));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const applyJob = async (jobId) => {
    try {
      await API.post(`/applications/apply/${jobId}`, {});
      setAppliedJobs(prev => [...prev, jobId]);
    } catch {
      alert("Already applied or failed.");
    }
  };

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <div className="jobs-header-left">
          <button className="btn-ghost" onClick={() => navigate("/dashboard")}>← Back</button>
          <div>
            <div className="jobs-title">Available Jobs</div>
            <div className="jobs-subtitle">{loading ? "Loading..." : `${jobs.length} matching your profile`}</div>
          </div>
        </div>
      </div>

      {!loading && jobs.length === 0 ? (
        <div className="jobs-empty">
          <h3>No Jobs Available</h3>
          <p>No opportunities match your current profile. Check back soon!</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h3>{job.title}</h3>
              <p className="job-company">🏢 {job.company}</p>
              <p className="job-desc">{job.description}</p>
              <div className="job-tags">
                <span className="job-tag cgpa">Min CGPA: {job.minCGPA}</span>
                {job.eligibleDepartments.map(d => (
                  <span key={d} className="job-tag">{d.toUpperCase()}</span>
                ))}
              </div>
              <button
                disabled={appliedJobs.includes(job._id)}
                onClick={() => applyJob(job._id)}
              >
                {appliedJobs.includes(job._id) ? "✓ Applied" : "Apply Now"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Jobs;
