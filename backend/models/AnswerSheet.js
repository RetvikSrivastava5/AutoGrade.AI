const mongoose = require("mongoose");

const answerSheetSchema = new mongoose.Schema(
  {
    exam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    filePaths: {
  type: [String],
  required: true
  },

    extractedText: String,
    parsedAnswers: Object,
    evaluation: Array,
    totalScore: Number,
    status: {
      type: String,
      enum: ["PENDING", "EVALUATED"],
      default: "PENDING"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AnswerSheet", answerSheetSchema);
