const Exam = require("../models/Exam");
const AnswerSheet = require("../models/AnswerSheet");
const Result = require("../models/Result");

const SECTIONS = require("../constants/sections");

const { extractText } = require("../services/ocr.service");
const {
  evaluateAnswers,
  extractAnswersWithSections,
  normalizeQuestionKey
} = require("../services/evaluation.service");

/* ===============================
   1️⃣ CREATE EXAM
================================ */
const createExam = async (req, res) => {
  try {
    const { subject, examDate } = req.body;

    if (!subject || !examDate) {
      return res.status(400).json({
        success: false,
        message: "subject and examDate are required"
      });
    }

    const exam = await Exam.create({
      title: subject,
      examDate,
      createdBy: req.user?.id,
      questions: [],
      totalMarks: 0
    });

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      exam
    });

  } catch (error) {
    console.error("❌ Create Exam Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

/* ===============================
   2️⃣ UPLOAD QUESTION PAPER
================================ */
const uploadQuestionPaper = async (req, res) => {
  try {

    const { examId } = req.params;

    console.log("📄 Question Paper Files:", req.files);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Question paper file required"
      });
    }

    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    const filePaths = req.files.map(file => file.path);

    exam.questionPaper = filePaths;

    await exam.save();

    res.json({
      success: true,
      message: "Question papers uploaded successfully",
      files: filePaths
    });

  } catch (error) {

    console.error("❌ Question Paper Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Upload failed"
    });

  }
};

/* ===============================
   3️⃣ UPLOAD MODEL ANSWERS
================================ */
const uploadModelAnswers = async (req, res) => {
  try {

    const { examId } = req.params;

    console.log("📄 Model Answer Files:", req.files);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Model answer images required"
      });
    }

    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    let combinedText = "";

    for (const file of req.files) {
      const pageText = await extractText(file.path);
      combinedText += `\n${pageText}`;
    }

    const parsedAnswers = extractAnswersWithSections(combinedText);

    const questionsMap = new Map();

    for (const rawKey of Object.keys(parsedAnswers)) {

      const normalizedKey = normalizeQuestionKey(rawKey);
      if (!normalizedKey) continue;

      const { section, text } = parsedAnswers[rawKey];

      if (!text || text.trim().length < 5) continue;

      let maxMarks = 7;

      if (section === SECTIONS.SECTION_A) maxMarks = 2;
      if (section === SECTIONS.SECTION_B) maxMarks = 7;
      if (section === SECTIONS.SECTION_C) maxMarks = 7;

      questionsMap.set(normalizedKey, {
        questionKey: normalizedKey,
        section,
        maxMarks,
        modelAnswer: text.trim()
      });
    }

    const questions = Array.from(questionsMap.values());

    exam.questions = questions;
    exam.totalMarks = questions.reduce((sum, q) => sum + q.maxMarks, 0);
    exam.modelAnswers = req.files.map(f => f.path);

    await exam.save();

    res.json({
      success: true,
      message: "Model answers processed successfully",
      totalQuestions: questions.length,
      totalMarks: exam.totalMarks
    });

  } catch (error) {

    console.error("❌ Model Answer Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Upload failed",
      error: error.message
    });

  }
};

/* ===============================
   4️⃣ UPLOAD + EVALUATE ANSWER SHEET
================================ */
const uploadAnswerSheet = async (req, res) => {
  try {

    const { examId } = req.params;
    const { studentId } = req.body;

    console.log("📄 Answer Sheet Files:", req.files);

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: "studentId is required"
      });
    }

    let files = [];

    if (req.files?.length) {
      files = req.files;
    } 
    else if (req.file) {
      files = [req.file];
    } 
    else {
      return res.status(400).json({
        success: false,
        message: "Answer sheet images required"
      });
    }

    const exam = await Exam.findById(examId);

    if (!exam || exam.questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Exam questions not configured"
      });
    }

    let combinedText = "";

    for (const file of files) {
      const pageText = await extractText(file.path);
      combinedText += `\n${pageText}`;
    }

    const result = evaluateAnswers(exam, combinedText);

    const answerSheet = await AnswerSheet.create({
      exam: examId,
      student: studentId,
      filePaths: files.map(f => f.path),
      extractedText: combinedText,
      status: "EVALUATED"
    });

    await Result.deleteOne({ exam: examId, student: studentId });

    const finalResult = await Result.create({
      exam: examId,
      student: studentId,
      totalMarks: exam.totalMarks,
      obtainedMarks: result.obtainedMarks,
      evaluation: result.evaluation
    });

    res.json({
      success: true,
      message: "Answer sheet evaluated successfully",
      answerSheetId: answerSheet._id,
      resultId: finalResult._id,
      obtainedMarks: finalResult.obtainedMarks,
      totalMarks: finalResult.totalMarks,
      questionWiseMarks: finalResult.evaluation
    });

  } catch (error) {

    console.error("❌ Answer Sheet Evaluation Error:", error);

    res.status(500).json({
      success: false,
      message: "Evaluation failed",
      error: error.message
    });
  }
};

/* ===============================
   5️⃣ GET EXAM DETAILS
================================ */
const getExam = async (req, res) => {
  try {

    const { examId } = req.params;

    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    res.json({
      success: true,
      exam
    });

  } catch (error) {

    console.error("❌ Get Exam Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }
};

/* ===============================
   EXPORTS
================================ */
module.exports = {
  createExam,
  uploadQuestionPaper,
  uploadModelAnswers,
  uploadAnswerSheet,
  getExam
};