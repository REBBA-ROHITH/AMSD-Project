require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");
const app = express();

// Fix: CORS only allow frontend origin
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// ROUTES
const studentRoutes = require("./routes/studentRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const jobRoutes = require("./routes/jobRoutes");
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/students", studentRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/admin", adminRoutes);
app.use("/uploads/resumes", express.static(path.join(__dirname, "uploads/resumes")));
// Fix: Use db.js connectDB function
connectDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log("Server running on port", process.env.PORT)
  );
});
