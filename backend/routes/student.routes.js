const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware.js");
const role = require("../middleware/role.middleware.js");

const {
  getMyResults,
  getResultDetail
} = require("../controllers/student.controller");

const Result = require("../models/Result"); // ✅ ADDED

/* =====================
   STUDENT DASHBOARD
===================== */
router.get(
  "/dashboard",
  protect,
  role("student"),
  (req, res) => {
    res.json({
      success: true,
      message: "Student dashboard access granted"
    });
  }
);

/* =====================
   RESULTS
===================== */
router.get(
  "/results",
  protect,
  role("student"),
  getMyResults
);

/* =====================
   RESULT DETAIL
===================== */
router.get(
  "/results/:resultId",
  protect,
  role("student"),
  getResultDetail
);

/* ===============================
   STUDENT PERFORMANCE ANALYTICS
   (FOR ANALYTICS PAGE)
================================ */

router.get(
  "/result/:examId/:studentId",
  protect,
  role("student"),
  async (req, res) => {
    try {

      const { examId, studentId } = req.params;

      const result = await Result.findOne({
        exam: examId,
        student: studentId
      });

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Result not found"
        });
      }

      res.json({
        success: true,
        obtainedMarks: result.obtainedMarks,
        totalMarks: result.totalMarks,
        evaluation: result.evaluation
      });

    } catch (error) {

      console.error("Analytics Error:", error);

      res.status(500).json({
        success: false,
        message: "Server error"
      });

    }
  }
);

module.exports = router;