const Result = require("../models/Result");

/* =========================
   CREATE RESULT
========================= */
const createResult = async (req, res) => {
  try {

    const { student, exam, totalMarks, obtainedMarks } = req.body;

    if (!student || !exam || !totalMarks || !obtainedMarks) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const result = new Result({
      student,
      exam,
      totalMarks,
      obtainedMarks
    });

    await result.save();

    res.status(201).json({
      success: true,
      message: "Result added successfully",
      result
    });

  } catch (error) {

    console.error("ADD RESULT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


/* =========================
   GET ALL RESULTS
========================= */
const getAllResults = async (req, res) => {
  try {

    const results = await Result.find()
      .populate({
        path: "student",
        select: "name username email role"
      })
      .populate({
        path: "exam",
        select: "title totalMarks"
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      results
    });

  } catch (error) {

    console.error("GET RESULT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


/* =========================
   DELETE RESULT
========================= */
const deleteResult = async (req, res) => {
  try {

    const result = await Result.findByIdAndDelete(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Result deleted successfully"
    });

  } catch (error) {

    console.error("DELETE RESULT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createResult,
  getAllResults,
  deleteResult
};