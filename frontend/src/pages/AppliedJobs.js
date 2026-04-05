import React, { useEffect, useState } from "react";
import API from "../services/api";

function AppliedJobs() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    API.get("/applications/my")
      .then((res) => setApps(res.data))
      .catch(() => alert("Failed to load applications"));
  }, []);

  return (
    <div style={{ padding: "30px" }} class = "app-gradient">
      <h2>Applied Jobs</h2>

      {apps.map((app) => (
        <div key={app._id} style={styles.card}>
          <h3>{app.job.title}</h3>
          <p>{app.job.company}</p>
          <p>Status: Applied</p>
        </div>
      ))}
    </div>
  );
}

export default AppliedJobs;

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "10px",
  },
};
