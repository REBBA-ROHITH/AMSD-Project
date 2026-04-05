const express = require("express");
const router = express.Router();
const {
  registerStudent,
  loginStudent,
  getMyProfile,
  forgotPassword,
  resetPassword,
  updateResume,
} = require("../controllers/studentController");
const { authStudent } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.post("/register", upload.single("resume"), registerStudent);
router.post("/login", loginStudent);
router.get("/me", authStudent, getMyProfile);

// Resume update
router.put("/update-resume", authStudent, upload.single("resume"), updateResume);

// Password Reset
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

module.exports = router;