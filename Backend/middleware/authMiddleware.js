const jwt = require("jsonwebtoken");
const Student = require("../models/Student"); // ✅ MISSING IMPORT FIX

// ================= STUDENT AUTH =================
exports.authStudent = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ⚠️ IMPORTANT: id field match cheyyali
    const studentId = decoded.id || decoded.studentId;

    if (!studentId) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(401).json({ message: "Student not found" });
    }

    req.user = student; // 🔥 cgpa & department from DB
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

// ================= ADMIN AUTH =================
exports.authAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Not admin" });
    }

    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};
