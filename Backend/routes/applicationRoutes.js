const express = require("express");
const router = express.Router();

const {
  applyJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
  deleteApplication,
} = require("../controllers/applicationController");

const {
  authStudent,
  authAdmin,
} = require("../middleware/authMiddleware");

// STUDENT
router.post("/apply/:jobId", authStudent, applyJob);
router.get("/my", authStudent, getMyApplications);

// ADMIN
router.get("/all", authAdmin, getAllApplications);
router.put("/:id/status", authAdmin, updateApplicationStatus);
router.delete("/:id", authAdmin, deleteApplication);
module.exports = router;
