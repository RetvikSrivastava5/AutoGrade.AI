const express = require("express");
const router = express.Router();
const Result = require("../models/Result");

router.get("/student/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;

    console.log("Student ID:", studentId);

    const results = await Result.find({
      student: studentId,
    }).populate("exam", "title totalMarks");

    console.log("Results:", results);

    res.status(200).json({
      success: true,
      results: results || [],
    });

  } catch (error) {

    console.error("Result Fetch Error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});

module.exports = router;