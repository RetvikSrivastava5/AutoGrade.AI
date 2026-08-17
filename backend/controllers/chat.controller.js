const axios = require("axios");
const Result = require("../models/Result");

exports.getFeedback = async (req, res) => {
  try {
    const { studentId, examId } = req.body;

    if (!studentId || !examId) {
      return res.status(400).json({
        success: false,
        message: "studentId and examId required"
      });
    }

    // Fetch result from DB
    const result = await Result.findOne({
      student: studentId,
      exam: examId
    }).populate("exam", "title totalMarks");

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found"
      });
    }

    // Calculate percentage
    const percentage =
      result.totalMarks > 0
        ? ((result.obtainedMarks / result.totalMarks) * 100).toFixed(2)
        : 0;

    const summary = `
Exam: ${result.exam?.title || "Exam"}
Total Marks: ${result.totalMarks}
Obtained Marks: ${result.obtainedMarks}
Percentage: ${percentage}%
`;

    // Call OpenRouter
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3-8b-instruct",
        messages: [
          {
            role: "system",
            content: `
You are an academic performance mentor.

Generate concise, structured, student-friendly feedback.

Format strictly as:

🔹 Strengths:
- Point 1
- Point 2

🔹 Areas to Improve:
- Point 1
- Point 2

🔹 Action Plan:
- Step 1
- Step 2
- Step 3

End with one motivational sentence.
`
          },
          {
            role: "user",
            content: `Analyze this exam result and generate feedback:\n${summary}`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "AI Evaluation System"
        }
      }
    );

    const aiFeedback = response.data.choices[0].message.content;

    res.status(200).json({
      success: true,
      feedback: aiFeedback
    });

  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "AI Feedback Generation Failed"
    });
  }
};