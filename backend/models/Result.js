const mongoose = require("mongoose");

// IMPORTANT: import Exam model
require("./Exam");

const resultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  exam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exam",
    required: true
  },

  obtainedMarks: {
    type: Number,
    required: true
  },

  totalMarks: {
    type: Number,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports =
  mongoose.models.Result || mongoose.model("Result", resultSchema);