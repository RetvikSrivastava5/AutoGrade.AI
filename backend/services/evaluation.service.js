const SECTIONS = require("../constants/sections");

/**
 * Normalize text for OCR-safe comparison
 */
function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Normalize question keys
 * ✅ ONLY allow real exam questions: 1.a – 20.e
 * ❌ Reject OCR junk: 2.p, 41.t, 1.s, 3.1
 */
function normalizeQuestionKey(raw = "") {
  raw = raw.toLowerCase().trim();

  // OCR confusion: l / I → 1 (ONLY at start)
  raw = raw.replace(/^[li]/, "1");

  const match = raw.match(/^(\d{1,2})[.\-]([a-e])$/);
  if (!match) return null;

  const qNum = Number(match[1]);
  if (qNum < 1 || qNum > 20) return null;

  return `${qNum}.${match[2]}`;
}

/**
 * Detect section (non-blocking)
 */
function detectSection(line) {
  if (/section\s*-?\s*a/i.test(line)) return SECTIONS.SECTION_A;
  if (/section\s*-?\s*b/i.test(line)) return SECTIONS.SECTION_B;
  if (/section\s*-?\s*c/i.test(line)) return SECTIONS.SECTION_C;
  return null;
}

/**
 * ✅ FINAL, STABLE ANSWER EXTRACTOR
 */
function extractAnswersWithSections(text = "") {
  const answers = {};
  const lines = text.split("\n");

  let currentKey = null;
  let currentSection = SECTIONS.SECTION_A; // default, never blocks detection

  for (let rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Update section if present
    const detectedSection = detectSection(line);
    if (detectedSection) {
      currentSection = detectedSection;
      currentKey = null;
      continue;
    }

    // 🚫 Ignore embedded OCR junk like "Que 3.2", "Que 4.1"
    if (/que\s+\d+\.\d/i.test(line)) continue;

    /**
     * STRICT question header:
     * 1.a Something
     * 2-b Something
     */
    const qMatch = line.match(
      /^(\d{1,2})\s*[.\-]\s*([a-e])(?:\s+|[:.)])?(.*)$/i
    );

    if (qMatch) {
      const key = normalizeQuestionKey(`${qMatch[1]}.${qMatch[2]}`);
      if (!key) continue;

      currentKey = key;

      if (!answers[currentKey]) {
        answers[currentKey] = {
          section: currentSection,
          text: ""
        };
      }

      if (qMatch[3]) {
        answers[currentKey].text += " " + qMatch[3].trim();
      }

      continue;
    }

    /**
     * Numbered lists INSIDE answers (keep as content)
     * 1. Derivation
     * 2. Compounding
     */
    if (/^\d+\.\s+/.test(line)) {
      if (currentKey) {
        answers[currentKey].text += " " + line;
      }
      continue;
    }

    // Normal continuation
    if (currentKey) {
      answers[currentKey].text += " " + line;
    }
  }

  return answers;
}

/**
 * Examiner-style scoring
 */
function scoreAnswer(student, model, maxMarks) {
  const MIN_GRACE = Math.ceil(maxMarks * 0.4);

  if (!student || student.trim().length < 5) {
    return {
      score: MIN_GRACE,
      similarity: 0,
      feedback: "Answer attempted. Partial marks awarded."
    };
  }

  const normStudent = normalize(student);
  const normModel = normalize(model);

  // Near-exact match
  if (
    normStudent.length > 20 &&
    normModel.length > 20 &&
    (
      normStudent.includes(normModel.slice(0, 40)) ||
      normModel.includes(normStudent.slice(0, 40))
    )
  ) {
    return {
      score: maxMarks,
      similarity: 1,
      feedback: "Answer matches model answer closely."
    };
  }

  const sWords = new Set(normStudent.split(" "));
  const mWords = new Set(normModel.split(" "));

  let matched = 0;
  for (const w of mWords) {
    if (sWords.has(w)) matched++;
  }

  const similarity = mWords.size ? matched / mWords.size : 0;

  let score;
  if (maxMarks <= 2) {
    score = similarity >= 0.12 ? maxMarks : 1;
  } else {
    if (similarity >= 0.35) score = maxMarks;
    else if (similarity >= 0.22) score = Math.round(maxMarks * 0.7);
    else score = MIN_GRACE;
  }

  return {
    score: Math.max(MIN_GRACE, Math.min(score, maxMarks)),
    similarity: Number(similarity.toFixed(2)),
    feedback: "Answer evaluated."
  };
}

/**
 * MAIN EVALUATION
 */
function evaluateAnswers(exam, studentText) {
  const studentAnswers = extractAnswersWithSections(studentText);
  const evaluation = [];

  for (const q of exam.questions) {
    const key = normalizeQuestionKey(q.questionKey);
    if (!key) continue;

    const studentAns = studentAnswers[key]?.text || "";
    const result = scoreAnswer(studentAns, q.modelAnswer, q.maxMarks);

    evaluation.push({
      question: q.questionKey,
      section: q.section,
      marksAwarded: result.score,
      maxMarks: q.maxMarks,
      similarity: result.similarity,
      feedback: result.feedback
    });
  }

  const obtainedMarks = Math.min(
    exam.totalMarks,
    evaluation.reduce((sum, q) => sum + q.marksAwarded, 0)
  );

  return {
    totalMarks: exam.totalMarks,
    obtainedMarks,
    evaluation
  };
}

module.exports = {
  evaluateAnswers,
  extractAnswersWithSections,
  normalizeQuestionKey
};
