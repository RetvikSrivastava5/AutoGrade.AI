const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware.js");
const role = require("../middleware/role.middleware.js");
const upload = require("../middleware/upload.middleware.js");

const teacherController = require("../controllers/teacher.controller");

/* Dashboard */
router.get("/dashboard",
  protect,
  role("teacher"),
  (req, res) => {
    res.json({
      success: true,
      message: "Teacher dashboard access granted"
    });
  }
);

/* Create Exam */
router.post(
  "/exam",
  protect,
  role("teacher"),
  teacherController.createExam
);

/* Upload Question Paper */
router.post(
  "/exam/:examId/question-paper",
  protect,
  role("teacher"),
  upload.array("files", 10),
  teacherController.uploadQuestionPaper
);

/* Upload Model Answers */
router.post(
  "/exam/:examId/model-answers",
  protect,
  role("teacher"),
  upload.array("files", 10),
  teacherController.uploadModelAnswers
);

/* Upload Answer Sheet */
router.post(
  "/exam/:examId/answer-sheet",
  protect,
  role("teacher"),
  upload.array("answers", 20),
  teacherController.uploadAnswerSheet
);

/* ===============================
   GET EXAM DETAILS (NEW)
================================ */

router.get(
  "/exam/:examId",
  protect,
  role("teacher"),
  teacherController.getExam
);

module.exports = router;