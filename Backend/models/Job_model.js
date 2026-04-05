const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  description: { type: String, required: true },

  minCGPA: {
    type: Number,
    required: true
  },

  eligibleDepartments: {
    type: [String],
    required: true
  },

  requiredSkills: {
    type: [String],
    default: []
  }
}, { timestamps: true }); // Fix: added timestamps

module.exports = mongoose.model("Job", jobSchema);
