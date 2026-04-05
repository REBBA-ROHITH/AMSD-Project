const Job = require("../models/Job_model");

exports.createJob = async (req, res) => {
  try {
    const { title, company, description, minCGPA, eligibleDepartments, requiredSkills } = req.body;

    if (!title || !company || !description || minCGPA === undefined || !eligibleDepartments) {
      return res.status(400).json({ message: "All job fields are required" });
    }

    const job = new Job({ title, company, description, minCGPA, eligibleDepartments, requiredSkills });
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create job" });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const { cgpa, department } = req.user;

    if (!cgpa || !department) {
      return res.status(400).json({
        message: "Student profile incomplete (CGPA/Department missing)",
      });
    }

    const jobs = await Job.find({
      minCGPA: { $lte: Number(cgpa) },
      eligibleDepartments: { $in: [department.toLowerCase()] },
    });

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
};