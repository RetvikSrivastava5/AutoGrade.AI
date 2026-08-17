exports.generateFeedback = ({
  question,
  marksAwarded,
  maxMarks,
  similarity,
  baseFeedback
}) => {
  let response = [];

  // Score summary
  response.push(
    `You scored ${marksAwarded} out of ${maxMarks} marks for question ${question}.`
  );

  // Interpretation
  if (marksAwarded === maxMarks) {
    response.push("Excellent answer. You covered all expected points.");
  } else if (similarity >= 0.7) {
    response.push(
      "Your answer was mostly correct but lacked some clarity or completeness."
    );
  } else {
    response.push(
      "Your answer partially matched the expected answer."
    );
  }

  // Existing evaluator feedback
  if (baseFeedback) {
    response.push(`Evaluator note: ${baseFeedback}`);
  }

  // Suggestions
  response.push("How to improve:");
  response.push("• Write answers in structured points");
  response.push("• Include key definitions");
  response.push("• Add one relevant example");
  response.push("• Use clear headings if possible");

  return response.join("\n");
};
