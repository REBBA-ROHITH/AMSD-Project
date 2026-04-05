import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminPostJob.css";

const departmentSkills = {
  cse:          ["Java","Python","C++","JavaScript","React","NodeJS","MongoDB","SQL","Data Structures","Algorithms","AWS","Docker","Web Development"],
  aiml:         ["Python","Machine Learning","Deep Learning","TensorFlow","PyTorch","Data Science","Data Analysis","NLP","Computer Vision","Statistics","SQL"],
  cybersecurity:["Network Security","Ethical Hacking","Penetration Testing","Cryptography","Cyber Threat Analysis","Security Auditing","Kali Linux","Digital Forensics","Incident Response"],
  iot:          ["Embedded Systems","Arduino","Raspberry Pi","Sensor Integration","MQTT","Edge Computing","C Programming","Python","Hardware Interfacing","IoT Security"],
  mca:          ["Java","Python","SQL","MongoDB","Web Development","Cloud Computing","Data Analysis","Power BI","Tableau","Big Data"],
  mba:          ["Digital Marketing","Financial Analysis","Business Analytics","Strategic Management","Market Research","Project Management","Operations Management","Entrepreneurship","Leadership","Excel"],
  bba:          ["Sales","Marketing","Customer Relationship Management","Business Communication","Human Resource Management","Accounting","Supply Chain Management","Negotiation","Public Relations","Excel"],
};

const ALL_DEPARTMENTS = Object.keys(departmentSkills);

function AdminPostJob() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [minCGPA, setMinCGPA] = useState("");
  const [eligibleDepartments, setEligibleDepartments] = useState([]);
  const [requiredSkills, setRequiredSkills] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const availableSkills = [...new Set(eligibleDepartments.flatMap((d) => departmentSkills[d] || []))];

  const toggleDept = (dept) => {
    const updated = eligibleDepartments.includes(dept)
      ? eligibleDepartments.filter((d) => d !== dept)
      : [...eligibleDepartments, dept];
    setEligibleDepartments(updated);
    const newAvail = [...new Set(updated.flatMap((d) => departmentSkills[d] || []))];
    setRequiredSkills((prev) => prev.filter((s) => newAvail.includes(s)));
  };

  const toggleSkill = (skill) => {
    setRequiredSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false); setError(false);
    try {
      await API.post("/jobs", { title, company, description, minCGPA: Number(minCGPA), eligibleDepartments, requiredSkills });
      setSuccess(true);
      setTitle(""); setCompany(""); setDescription(""); setMinCGPA("");
      setEligibleDepartments([]); setRequiredSkills([]);
    } catch { setError(true); }
  };

  return (
    <div className="post-job-page">
      <div className="post-job-container">
        <div className="post-job-back">
          <button className="btn-ghost" onClick={() => navigate("/admin/dashboard")}>← Back</button>
        </div>

        <div className="post-job-card">
          <h2>Post New Job</h2>
          <p className="post-job-subtitle">Fill in the details to create a new listing</p>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Job Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="text" placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} required />
            <textarea placeholder="Job Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
            <input type="number" step="0.1" min="0" max="10" placeholder="Minimum CGPA" value={minCGPA} onChange={(e) => setMinCGPA(e.target.value)} required />

            <div>
              <p className="section-label">Eligible Departments</p>
              <div className="checkbox-grid">
                {ALL_DEPARTMENTS.map((dept) => (
                  <label key={dept} className={`check-chip${eligibleDepartments.includes(dept) ? " active" : ""}`}>
                    <input type="checkbox" checked={eligibleDepartments.includes(dept)} onChange={() => toggleDept(dept)} />
                    {dept.toUpperCase()}
                  </label>
                ))}
              </div>
            </div>

            {eligibleDepartments.length > 0 && (
              <div>
                <p className="section-label">
                  Required Skills <span className="section-hint">— based on selected departments</span>
                </p>
                <div className="skills-grid">
                  {availableSkills.map((skill) => (
                    <label key={skill} className={`skill-chip${requiredSkills.includes(skill) ? " active" : ""}`}>
                      <input type="checkbox" checked={requiredSkills.includes(skill)} onChange={() => toggleSkill(skill)} />
                      {skill}
                    </label>
                  ))}
                </div>
              </div>
            )}

            <button type="submit">Post Job</button>
            {success && <p className="post-success">✅ Job posted successfully!</p>}
            {error   && <p className="post-error">❌ Failed to post job. Try again.</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminPostJob;
