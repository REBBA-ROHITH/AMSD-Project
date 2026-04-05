import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cropper from "react-easy-crop";
import getCroppedImg from "../components/cropImage";
import API from "../services/api";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [saveMessage, setSaveMessage] = useState("");

  // Resume states
  const [newResume, setNewResume] = useState(null);
  const [newResumeName, setNewResumeName] = useState("");
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeMsg, setResumeMsg] = useState("");

  const getImageKey = (s) => `profileImage_${s?.email || "unknown"}`;

  useEffect(() => {
    const stored = localStorage.getItem("studentData");
    if (!stored) { navigate("/"); return; }
    const parsed = JSON.parse(stored);
    setStudent(parsed);
    setEditForm(parsed);
    const img = localStorage.getItem(getImageKey(parsed));
    if (img) setProfileImage(img);
  }, [navigate]);

  if (!student) return null;

  // Image handling
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageSrc(reader.result);
    reader.readAsDataURL(file);
  };

  const saveCroppedImage = async () => {
    const cropped = await getCroppedImg(imageSrc, croppedAreaPixels);
    setProfileImage(cropped);
    localStorage.setItem(getImageKey(student), cropped);
    setImageSrc(null);
  };

  // Edit profile handling
  const handleEditChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSkillsChange = (value) => {
    const skillsArray = value.split(",").map((s) => s.trim()).filter(Boolean);
    setEditForm((prev) => ({ ...prev, skills: skillsArray }));
  };

  const saveProfile = () => {
    const updated = { ...student, ...editForm };
    setStudent(updated);
    localStorage.setItem("studentData", JSON.stringify(updated));
    setIsEditing(false);
    setSaveMessage("Profile updated successfully!");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const cancelEdit = () => {
    setEditForm(student);
    setIsEditing(false);
  };

  // Resume handling
  const handleResumeUpdate = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      setResumeMsg("❌ Only PDF files are allowed.");
      return;
    }
    setNewResume(file);
    setNewResumeName(file.name);
    setResumeMsg("");
  };

  const uploadResume = async () => {
    if (!newResume) return;
    setResumeLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", newResume);
      const res = await API.put("/students/update-resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const updated = { ...student, resumePath: res.data.resumePath };
      setStudent(updated);
      localStorage.setItem("studentData", JSON.stringify(updated));
      setResumeMsg("✅ Resume updated successfully!");
      setNewResume(null);
      setNewResumeName("");
    } catch {
      setResumeMsg("❌ Upload failed. Try again.");
    } finally {
      setResumeLoading(false);
    }
  };

  const infoRows = [
    { icon: "✉️", label: "Email",      field: "email",      value: student.email },
    { icon: "🏛️", label: "Department", field: "department", value: student.department?.toUpperCase() },
    { icon: "⚧️", label: "Gender",     field: "gender",     value: student.gender },
    { icon: "📊", label: "CGPA",       field: "cgpa",       value: student.cgpa },
  ];

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-back">
          <button className="btn-ghost" onClick={() => navigate("/dashboard")}>← Back</button>
        </div>

        <div className="profile-card">

          {/* Crop overlay */}
          {imageSrc && (
            <div className="crop-overlay">
              <div className="crop-container">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={(_, px) => setCroppedAreaPixels(px)}
                />
              </div>
              <input
                type="range" min="1" max="3" step="0.1"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="zoom-slider"
              />
              <div className="crop-actions">
                <button className="btn-primary" onClick={saveCroppedImage}>Save Photo</button>
                <button className="btn-ghost" onClick={() => setImageSrc(null)}>Cancel</button>
              </div>
            </div>
          )}

          {/* Avatar */}
          <div className="profile-avatar-wrap">
            <img
              src={profileImage || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
              alt="avatar"
              className="profile-avatar"
            />
            <label className="avatar-edit-btn" title="Change photo">
              ✎
              <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
            </label>
          </div>

          {/* Save confirmation */}
          {saveMessage && <div className="save-message">{saveMessage}</div>}

          {/* Name */}
          {isEditing ? (
            <input
              className="edit-input edit-name"
              value={editForm.name || ""}
              onChange={(e) => handleEditChange("name", e.target.value)}
              placeholder="Full Name"
            />
          ) : (
            <div className="profile-name">{student.name}</div>
          )}

          <div className="profile-dept">
            {student.department?.toUpperCase()} • CGPA {student.cgpa}
          </div>

          {/* Edit controls */}
          <div className="edit-controls">
            {isEditing ? (
              <>
                <button className="btn-primary" onClick={saveProfile}>💾 Save Changes</button>
                <button className="btn-ghost" onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <button className="btn-secondary" onClick={() => setIsEditing(true)}>
                ✏️ Edit Profile
              </button>
            )}
          </div>

          {/* Info rows */}
          <div className="profile-info">
            {infoRows.map((r) => (
              <div className="info-row" key={r.label}>
                <span className="info-icon">{r.icon}</span>
                <div style={{ flex: 1 }}>
                  <div className="info-label">{r.label}</div>
                  {isEditing ? (
                    <input
                      className="edit-input"
                      value={editForm[r.field] || ""}
                      onChange={(e) => handleEditChange(r.field, e.target.value)}
                      placeholder={r.label}
                    />
                  ) : (
                    <div className="info-value">{r.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="skills-section">
            <h3>Skills</h3>
            {isEditing ? (
              <div>
                <input
                  className="edit-input"
                  defaultValue={student.skills?.join(", ") || ""}
                  onChange={(e) => handleSkillsChange(e.target.value)}
                  placeholder="e.g. React, Node.js, Python (comma-separated)"
                />
                <p className="edit-hint">Separate skills with commas</p>
              </div>
            ) : (
              <div className="skills-tags">
                {student.skills?.length > 0 ? (
                  student.skills.map((s, i) => (
                    <span key={i} className="skill-tag">{s}</span>
                  ))
                ) : (
                  <span style={{ color: "#94a3b8", fontSize: "13px" }}>No skills added</span>
                )}
              </div>
            )}
          </div>

          {/* Resume Section */}
          <div className="resume-section">
            <h3>Resume</h3>
            {student.resumePath ? (
              <div className="resume-row">
                <span>📄 Resume uploaded</span>
                <a
                  href={`http://localhost:5000/uploads/resumes/${student.resumePath}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-view-resume"
                >
                  View
                </a>
              </div>
            ) : (
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>No resume uploaded</p>
            )}

            <div className="resume-update-wrap">
              <label className={`resume-label ${newResumeName ? "has-file" : ""}`}>
                <span>📎</span>
                <span className="resume-text">
                  {newResumeName ? newResumeName : "Update Resume (PDF)"}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleResumeUpdate}
                  hidden
                />
              </label>
              {newResume && (
                <button className="btn-primary" onClick={uploadResume} disabled={resumeLoading}>
                  {resumeLoading ? "Uploading..." : "Upload"}
                </button>
              )}
            </div>
            {resumeMsg && <p className="resume-msg">{resumeMsg}</p>}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;