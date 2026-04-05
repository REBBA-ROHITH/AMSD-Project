const express = require("express");
const router = express.Router();

const { getJobs, createJob } = require("../controllers/jobController");
const { authStudent, authAdmin } = require("../middleware/authMiddleware");

router.get("/", authStudent, getJobs);     // 🔥 student only
router.post("/", authAdmin, createJob);    // admin only

module.exports = router;
