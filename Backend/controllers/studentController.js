const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const fs = require("fs");
const { sendWelcomeEmail } = require("../utils/emailService");

// REGISTER
// REGISTER
exports.registerStudent = async (req, res) => {
  try {
    const { name, email, password, department, cgpa, gender, skills } = req.body;

    if (!name || !email || !password || !department || !cgpa || !gender) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (Number(cgpa) < 0 || Number(cgpa) > 10) {
      return res.status(400).json({ message: "CGPA must be between 0 and 10" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Resume (PDF) is required" });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      // Delete uploaded file if email already exists
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);

    // Parse skills — FormData sends as string
    let parsedSkills = [];
    if (skills) {
      try {
        parsedSkills = typeof skills === "string" ? JSON.parse(skills) : skills;
      } catch {
        parsedSkills = [];
      }
    }

    const student = await Student.create({
      name,
      email,
      password: hashed,
      department,
      cgpa: Number(cgpa),
      gender,
      skills: parsedSkills,
      resumePath: req.file.filename,  // ← save filename only
    });

    console.log("✅ Student registered with resume:", req.file.filename);

    await sendWelcomeEmail(student.email, student.name);

    res.json({
      message: "Registered successfully",
      student: {
        name: student.name,
        email: student.email,
        department: student.department,
        cgpa: student.cgpa,
        skills: student.skills,
        resumePath: student.resumePath,
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Registration failed" });
  }
};

// UPDATE RESUME
// UPDATE RESUME
exports.updateResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "PDF file is required" });
    }

    const student = await Student.findById(req.user._id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Delete old resume file if exists
    if (student.resumePath) {
      const oldPath = path.join(__dirname, "../uploads/resumes", student.resumePath);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    // Save new filename only
    student.resumePath = req.file.filename;
    await student.save();

    console.log("✅ Resume updated:", req.file.filename);

    res.json({
      message: "Resume updated successfully",
      resumePath: req.file.filename,  // ← filename only, not full path
    });
  } catch (err) {
    console.error("Resume update error:", err);
    res.status(500).json({ message: "Resume update failed" });
  }
};

// LOGIN
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const student = await Student.findOne({ email });
    if (!student) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, student.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {
        id: student._id,
        role: "student",
        name: student.name,
        department: student.department,
        cgpa: student.cgpa,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Fix: Remove password from response
    const { password: _pw, ...studentData } = student.toObject();

    res.json({ token, student: studentData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
};

// PROFILE
exports.getMyProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user._id).select("-password");
    if (!student) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// ===================== FORGOT PASSWORD =====================
const crypto = require("crypto");
const { sendPasswordResetEmail } = require("../utils/emailService");

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const student = await Student.findOne({ email });
    if (!student) {
      return res.json({ message: "If this email is registered, a reset link has been sent." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    student.resetPasswordToken = token;
    student.resetPasswordExpires = expires;
    await student.save();

    const resetLink = `${process.env.FRONTEND_URL || "http://localhost:3000"}/reset-password/${token}`;
    await sendPasswordResetEmail(student.email, student.name, resetLink);

    res.json({ message: "If this email is registered, a reset link has been sent." });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ message: "Something went wrong. Try again." });
  }
};

// ===================== RESET PASSWORD =====================
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const student = await Student.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!student) {
      return res.status(400).json({ message: "Reset link is invalid or has expired." });
    }

    student.password = await bcrypt.hash(password, 10);
    student.resetPasswordToken = null;
    student.resetPasswordExpires = null;
    await student.save();

    res.json({ message: "Password reset successfully. You can now login." });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ message: "Something went wrong. Try again." });
  }
};