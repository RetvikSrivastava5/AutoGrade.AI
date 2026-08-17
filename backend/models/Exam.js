const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionKey: {
    type: String,
    required: true,
    match: /^\d+\.[a-z]$/i // allow 1.a , 2.b etc
  },

  section: {
    type: String,
    enum: ["A", "B", "C"],
    required: true
  },

  maxMarks: {
    type: Number,
    required: true,
    min: 0
  },

  modelAnswer: {
    type: String,
    required: true,
    minlength: 5
  }
});

const examSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  subject: {
    type: String
  },

  questions: {
    type: [questionSchema],
    default: []
  },

  totalMarks: {
    type: Number,
    default: 0,
    min: 0
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports =
  mongoose.models.Exam || mongoose.model("Exam", examSchema);