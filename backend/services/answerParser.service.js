const SECTIONS = require("../constants/sections");

/**
 * Normalize question key → 1.a
 */
function normalizeQuestionKey(raw = "") {
  return raw
    .toLowerCase()
    .replace(/[^\da-z]/g, "")   // remove junk
    .replace(/(\d+)([a-z])/, "$1.$2");
}

exports.parseAnswers = (text = "") => {
  const lines = text.split("\n");

  const answersMap = {};
  let currentKey = null;
  let currentSection = SECTIONS.SECTION_A;

  for (let rawLine of lines) {
    let line = rawLine.trim();
    if (!line) continue;

    /* ---------------- SECTION DETECTION ---------------- */
    if (/section\s*-?\s*a/i.test(line)) {
      currentSection = SECTIONS.SECTION_A;
      continue;
    }
    if (/section\s*-?\s*b/i.test(line)) {
      currentSection = SECTIONS.SECTION_B;
      continue;
    }
    if (/section\s*-?\s*c/i.test(line)) {
      currentSection = SECTIONS.SECTION_C;
      continue;
    }

    /* ---------------- OCR CLEANUP ---------------- */
    line = line
      .replace(/\b[lI]\s*\./g, "1.") // l.a / I.a → 1.a
      .replace(/\bO\b/g, "0")
      .replace(/Que\s*/i, "Que ");

    /* ---------------- QUESTION DETECTION ---------------- */
    const match = line.match(
      /^(?:que|q|ques|question)\s*(\d+\s*[\.\-]?\s*[a-z])\s*[:\)\.\-]?\s*(.*)/i
    );

    if (match) {
      const key = normalizeQuestionKey(match[1]);

      // ONLY accept canonical keys like 1.a
      if (!/^\d+\.[a-z]$/.test(key)) {
        currentKey = null;
        continue;
      }

      currentKey = key;

      if (!answersMap[currentKey]) {
        answersMap[currentKey] = {
          questionKey: key,
          section: currentSection,
          answer: ""
        };
      }

      if (match[2]) {
        answersMap[currentKey].answer += " " + match[2];
      }
    } 
    /* ---------------- CONTINUATION LINE ---------------- */
    else if (currentKey) {
      answersMap[currentKey].answer += " " + line;
    }
  }

  return Object.values(answersMap).map(q => ({
    question: q.questionKey,
    section: q.section,
    answer: q.answer.trim()
  }));
};
