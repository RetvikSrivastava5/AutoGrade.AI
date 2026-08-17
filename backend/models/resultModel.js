const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  exam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exam",
  },

  totalMarks: {
    type: Number,
    required: true,
  },

  obtainedMarks: {
    type: Number,
    required: true,
  },
});

module.exports =
  mongoose.models.Result || mongoose.model("Result", resultSchema);