const Result = require("../models/Result");

/**
 * 🧑‍🎓 Get all results of logged-in student
 */
exports.getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ student: req.user.id })
      .populate("exam", "title examDate totalMarks")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: results.length,
      results
    });
  } catch (error) {
    console.error("❌ Fetch Results Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch results"
    });
  }
};

/**
 * 🧑‍🎓 Get detailed result (question-wise + section-wise)
 */
exports.getResultDetail = async (req, res) => {
  try {
    const { resultId } = req.params;

    const result = await Result.findOne({
      _id: resultId,
      student: req.user.id
    }).populate("exam", "title totalMarks");

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found"
      });
    }

    // 🔥 Section-wise aggregation (FIXED)
    const sectionWise = {};

    result.evaluation.forEach(q => {
      if (!sectionWise[q.section]) {
        sectionWise[q.section] = { obtained: 0, max: 0 };
      }

      // ✅ FIX: use marksAwarded instead of obtainedMarks
      sectionWise[q.section].obtained += Number(q.marksAwarded) || 0;
      sectionWise[q.section].max += Number(q.maxMarks) || 0;
    });

    res.json({
      success: true,
      exam: result.exam,
      totalMarks: result.totalMarks,
      obtainedMarks: result.obtainedMarks,
      sectionWise,
      questionWiseMarks: result.evaluation
    });
  } catch (error) {
    console.error("❌ Result Detail Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch result details"
    });
  }
};
