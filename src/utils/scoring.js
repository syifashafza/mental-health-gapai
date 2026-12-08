import {
  QUESTIONS,
  SCORE_PARAMETERS,
  PILLAR_LIST,
  ASPECT_LIST,
} from "../data/testData";

export function evaluateTestResult(answers) {
  let totalScore = 0;

  const pillars = {};
  PILLAR_LIST.forEach((p) => {
    pillars[p] = { score: 0, max: 0, percentage: 0 };
  });

  const aspects = {};
  ASPECT_LIST.forEach((a) => {
    aspects[a] = { score: 0, max: 0, percentage: 0, pillar: "", ref: "" };
  });

  QUESTIONS.forEach((q) => {
    const hasAnswer = typeof answers[q.id] === "number";
    const rawScore = hasAnswer ? answers[q.id] : 0;

    // Jika soal belum dijawab (waktu habis), skor = 0.
    // Jika reverseScore = true, jawaban 0 -> 3 poin, jawaban 3 -> 0 poin.
    const effectiveScore = !hasAnswer
      ? 0
      : q.reverseScore
      ? 3 - rawScore
      : rawScore;

    totalScore += effectiveScore;

    if (pillars[q.pillar]) {
      pillars[q.pillar].score += effectiveScore;
      pillars[q.pillar].max += 3;
    }

    if (aspects[q.aspect]) {
      aspects[q.aspect].score += effectiveScore;
      aspects[q.aspect].max += 3;
      aspects[q.aspect].pillar = q.pillar;
      aspects[q.aspect].ref = q.reference;
    }
  });

  Object.keys(pillars).forEach((p) => {
    pillars[p].percentage =
      pillars[p].max > 0
        ? Math.round((pillars[p].score / pillars[p].max) * 100)
        : 0;
  });

  Object.keys(aspects).forEach((a) => {
    aspects[a].percentage =
      aspects[a].max > 0
        ? Math.round((aspects[a].score / aspects[a].max) * 100)
        : 0;
  });

  const matchedParam =
    SCORE_PARAMETERS.find(
      (p) => totalScore >= p.min && totalScore <= p.max
    ) || SCORE_PARAMETERS[SCORE_PARAMETERS.length - 1];

  return {
    totalScore,
    maxScore: QUESTIONS.length * 3, // 60
    percentage: Math.round((totalScore / (QUESTIONS.length * 3)) * 100),
    category: matchedParam.level,
    badgeClass: matchedParam.badgeClass,
    description: matchedParam.description,
    recommendation: matchedParam.recommendation,
    pillars,
    aspects,
  };
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}