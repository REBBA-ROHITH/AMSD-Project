import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Select from "react-select";
import API from "../services/api";
import "./Register.css";

const departmentSkills = {
  cse: [
    "Java", "Python", "C++", "C", "JavaScript", "TypeScript", "React", "Angular", "Vue.js",
    "NodeJS", "ExpressJS", "MongoDB", "SQL", "PostgreSQL", "MySQL", "Data Structures",
    "Algorithms", "AWS", "Azure", "Docker", "Kubernetes", "Git", "Linux", "Web Development",
    "REST APIs", "GraphQL", "System Design", "Operating Systems", "Computer Networks"
  ],

  aiml: [
    "Python", "R", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Keras",
    "Scikit-learn", "Data Science", "Data Analysis", "Data Visualization", "NLP",
    "Computer Vision", "OpenCV", "Statistics", "Mathematics", "SQL", "Big Data",
    "Hadoop", "Spark", "Power BI", "Tableau", "Feature Engineering", "Model Deployment",
    "Reinforcement Learning", "Generative AI", "LLMs", "Prompt Engineering"
  ],

  cybersecurity: [
    "Network Security", "Ethical Hacking", "Penetration Testing", "Cryptography",
    "Cyber Threat Analysis", "Security Auditing", "Kali Linux", "Digital Forensics",
    "Incident Response", "Malware Analysis", "Vulnerability Assessment", "Firewall Management",
    "SIEM", "Wireshark", "Metasploit", "Burp Suite", "OWASP", "Zero Trust Security",
    "Cloud Security", "Identity & Access Management", "SOC Operations", "Reverse Engineering"
  ],

  iot: [
    "Embedded Systems", "Arduino", "Raspberry Pi", "ESP32", "ESP8266", "Sensor Integration",
    "MQTT", "Edge Computing", "C Programming", "C++", "Python", "Hardware Interfacing",
    "IoT Security", "PCB Design", "Firmware Development", "RTOS", "Zigbee", "LoRa",
    "Bluetooth", "WiFi Protocols", "Cloud IoT", "AWS IoT", "Azure IoT", "Node-RED",
    "Industrial IoT", "Home Automation"
  ],

  mca: [
    "Java", "Python", "C++", "JavaScript", "SQL", "MongoDB", "PostgreSQL", "Web Development",
    "React", "NodeJS", "Cloud Computing", "AWS", "Azure", "Data Analysis", "Power BI",
    "Tableau", "Big Data", "Hadoop", "Machine Learning", "Cybersecurity Basics",
    "Software Testing", "Agile", "DevOps", "Git", "Linux", "System Analysis"
  ],

  mba: [
    "Digital Marketing", "Financial Analysis", "Business Analytics", "Strategic Management",
    "Market Research", "Project Management", "Operations Management", "Entrepreneurship",
    "Leadership", "Excel", "Power BI", "Tableau", "Supply Chain Management",
    "Human Resource Management", "Organizational Behavior", "Corporate Finance",
    "Investment Banking", "Risk Management", "Business Communication", "CRM",
    "Salesforce", "SAP", "ERP", "Product Management", "Brand Management",
    "Consumer Behavior", "Business Law"
  ],

  bba: [
    "Sales", "Marketing", "Customer Relationship Management", "Business Communication",
    "Human Resource Management", "Accounting", "Supply Chain Management", "Negotiation",
    "Public Relations", "Excel", "Tally", "Financial Accounting", "Cost Accounting",
    "Business Law", "Retail Management", "Event Management", "Digital Marketing",
    "Social Media Marketing", "E-Commerce", "Entrepreneurship", "Leadership",
    "Organizational Behavior", "Market Research"
  ],

  ece: [
    "Circuit Design", "VLSI Design", "Embedded Systems", "Signal Processing",
    "Digital Electronics", "Analog Electronics", "Microcontrollers", "Arduino",
    "Raspberry Pi", "PCB Design", "Verilog", "VHDL", "MATLAB", "Simulink",
    "Communication Systems", "RF Engineering", "Antenna Design", "IoT",
    "Python", "C Programming", "LabVIEW", "Oscilloscope", "Multisim",
    "5G Technology", "Wireless Communication", "Semiconductor Devices"
  ],

  eee: [
    "Circuit Analysis", "Power Systems", "Electrical Machines", "Control Systems",
    "PLC Programming", "SCADA", "Power Electronics", "Renewable Energy",
    "Solar Energy", "Wind Energy", "AutoCAD Electrical", "MATLAB", "Simulink",
    "Embedded Systems", "Microcontrollers", "Motor Drives", "Transformer Design",
    "Switchgear", "Protection Systems", "Smart Grid", "Energy Audit",
    "High Voltage Engineering", "Battery Management Systems", "EV Technology"
  ],

  mech: [
    "AutoCAD", "SolidWorks", "CATIA", "Ansys", "Pro-E", "Fusion 360",
    "Finite Element Analysis", "Computational Fluid Dynamics", "Thermodynamics",
    "Fluid Mechanics", "Manufacturing Processes", "CNC Programming",
    "3D Printing", "Robotics", "Industrial Automation", "PLC", "Lean Manufacturing",
    "Six Sigma", "Quality Control", "GD&T", "Welding Technology",
    "Heat Transfer", "Machine Design", "Material Science", "Metrology"
  ],

  civil: [
    "AutoCAD", "STAAD Pro", "ETABS", "Revit", "Civil 3D", "MATLAB",
    "Structural Analysis", "Foundation Design", "Geotechnical Engineering",
    "Transportation Engineering", "Surveying", "Total Station", "GPS Survey",
    "Construction Management", "Project Estimation", "Primavera", "MS Project",
    "Environmental Engineering", "Water Supply", "Sewage Treatment",
    "Concrete Technology", "Steel Design", "Road Design", "Building Information Modeling"
  ],

  it: [
    "Java", "Python", "JavaScript", "TypeScript", "React", "Angular", "NodeJS",
    "ExpressJS", "MongoDB", "SQL", "MySQL", "PostgreSQL", "REST APIs", "GraphQL",
    "AWS", "Azure", "GCP", "Docker", "Kubernetes", "DevOps", "CI/CD",
    "Git", "Linux", "Cybersecurity Basics", "Software Testing", "Selenium",
    "Agile", "Scrum", "System Design", "Microservices", "Cloud Computing",
    "Web Development", "Mobile Development", "React Native", "Flutter"
  ],

  ds: [
    "Python", "R", "SQL", "Statistics", "Mathematics", "Machine Learning",
    "Deep Learning", "Data Wrangling", "Data Visualization", "Power BI", "Tableau",
    "Excel", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn",
    "TensorFlow", "PyTorch", "Big Data", "Hadoop", "Spark", "Hive",
    "Feature Engineering", "A/B Testing", "Business Intelligence",
    "Data Storytelling", "Time Series Analysis", "Predictive Modeling",
    "Natural Language Processing", "Computer Vision"
  ],
};

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [gender, setGender] = useState("");
  const [skills, setSkills] = useState([]);
  const [resume, setResume] = useState(null);
  const [resumeName, setResumeName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const skillOptions = departmentSkills[department.toLowerCase()]?.map((s) => ({
    value: s, label: s,
  })) || [];

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed for resume.");
      setResume(null);
      setResumeName("");
      return;
    }
    setError("");
    setResume(file);
    setResumeName(file.name);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!resume) {
      setError("Please upload your resume (PDF).");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("department", department.toLowerCase());
      formData.append("cgpa", cgpa);
      formData.append("gender", gender);
      formData.append("skills", JSON.stringify(skills));
      formData.append("resume", resume);

      await API.post("/students/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Create Account</h2>
        <p className="register-subtitle">Join the Placement Portal</p>

        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Full Name" value={name}
            onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Email address" value={email}
            onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} required />

          <select value={department} onChange={(e) => { setDepartment(e.target.value); setSkills([]); }} required>
            <option value="">Select Department</option>
            {Object.keys(departmentSkills).map((d) => (
              <option key={d} value={d}>{d.toUpperCase()}</option>
            ))}
          </select>

          <select value={gender} onChange={(e) => setGender(e.target.value)} required>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          <input type="number" step="0.01" min="0" max="10"
            placeholder="CGPA (e.g. 8.5)" value={cgpa}
            onChange={(e) => setCgpa(e.target.value)} required />

          {department && (
            <div>
              <p className="skills-label">Select Your Skills</p>
              <Select
                classNamePrefix="react-select"
                options={skillOptions}
                isMulti
                placeholder="Search and select skills..."
                value={skillOptions.filter((o) => skills.includes(o.value))}
                onChange={(selected) => setSkills(selected.map((s) => s.value))}
              />
            </div>
          )}

          {/* Resume Upload */}
          <div className="resume-upload-wrap">
            <p className="skills-label">Upload Resume (PDF only)</p>
            <label className={`resume-label ${resumeName ? "has-file" : ""}`}>
              <span className="resume-icon">📄</span>
              <span className="resume-text">
                {resumeName ? resumeName : "Click to upload PDF"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleResumeChange}
                hidden
              />
            </label>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        {error && <p className="error-text">{error}</p>}

        <p className="register-link">
          Already registered? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;