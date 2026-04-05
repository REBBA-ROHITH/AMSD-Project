const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    unique: true,
    required: true
  },

  password: {
    type: String,
    required: true,
  },

  department: {
    type: String,
    required: true
  },

  cgpa: {
    type: Number,
    required: true
  },

  gender: {
    type: String,
    enum: ["male", "female", "other"],
    required: true
  },

  skills: {
    type: [String],
    default: []
  },

  profileImage: {
    type: String,
    default: ""
  },
resetPasswordToken:   { type: String, default: null },
resetPasswordExpires: { type: Date,   default: null },
resumePath: { type: String, default: "" },

}, { timestamps: true });

module.exports =
  mongoose.models.Student || mongoose.model("Student", studentSchema);