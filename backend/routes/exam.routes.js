const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const examController = require("../controllers/exam.controller");

/* CREATE EXAM */
router.post(
  "/",
  protect,
  role("teacher", "admin"),
  examController.createExam
);

/* GET ALL EXAMS */
router.get(
  "/",
  protect,
  examController.getAllExams
);

module.exports = router;