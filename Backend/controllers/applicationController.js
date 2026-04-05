const Application = require("../models/Application");
const Student = require("../models/Student");
const Job = require("../models/Job_model");
const { sendApplicationEmail, sendStatusUpdateEmail } = require("../utils/emailService");

// ================= STUDENT APPLY =================
exports.applyJob = async (req, res) => {
  try {
    const studentId = req.user._id;
    const { jobId } = req.params;

    const existing = await Application.findOne({
      student: studentId,
      job: jobId,
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = new Application({
      student: studentId,
      job: jobId,
      status: "applied",
    });

    await application.save();

    // Send application confirmation email
    const job = await Job.findById(jobId);
    if (job) {
      await sendApplicationEmail(req.user.email, req.user.name, job.title, job.company);
    }

    res.json({ message: "Applied successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= STUDENT VIEW =================
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ student: req.user._id }).populate("job");
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

// ================= ADMIN VIEW =================
exports.getAllApplications = async (req, res) => {
  try {
    const apps = await Application.find()
      .populate("student", "name email department cgpa resumePath")
      .populate("job", "title company");
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

// ================= ADMIN UPDATE =================
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ["applied", "selected", "rejected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const app = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("student", "name email").populate("job", "title company");

    if (!app) return res.status(404).json({ message: "Application not found" });

    // Send status update email (only for selected/rejected)
    if (status === "selected" || status === "rejected") {
      await sendStatusUpdateEmail(
        app.student.email,
        app.student.name,
        app.job.title,
        app.job.company,
        status
      );
    }

    res.json(app);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};

// ================= ADMIN DELETE =================
exports.deleteApplication = async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};
