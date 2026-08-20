// Timed mock test (oefentoets) — 45 minutes, mixed subjects
const OEFENTOETS_CONFIG = {
  DURATION_SECONDS: 45 * 60,
  COUNTS: { math: 8, lezen: 6, taal: 6 },
};

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandomFromTopics(exerciseMap, topicIds, count) {
  const pool = [];
  topicIds.forEach((topicId) => {
    (exerciseMap[topicId] || []).forEach((ex, idx) => {
      pool.push({ topicId, index: idx, ex });
    });
  });
  return shuffleArray(pool).slice(0, count);
}

function buildOefentoets() {
  const mathTopics = ['breuken', 'procenten', 'verhoudingen', 'verhaalsom'];
  const taalTopics = ['spelling', 'taalverzorging', 'werkwoorden'];
  const lezenTopics = ['korte_teksten', 'lange_teksten', 'nieuws'];

  const math = pickRandomFromTopics(MATH_EXERCISES, mathTopics, OEFENTOETS_CONFIG.COUNTS.math)
    .map((item) => ({ section: 'math', ...item }));
  const lezen = typeof LEZEN_EXERCISES !== 'undefined'
    ? pickRandomFromTopics(LEZEN_EXERCISES, lezenTopics, OEFENTOETS_CONFIG.COUNTS.lezen)
        .map((item) => ({ section: 'lezen', ...item }))
    : [];
  const taal = pickRandomFromTopics(TAAL_EXERCISES, taalTopics, OEFENTOETS_CONFIG.COUNTS.taal)
    .map((item) => ({ section: 'taal', ...item }));

  return shuffleArray([...math, ...lezen, ...taal]);
}

function formatOefentoetsTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const OEFENTOETS_WEIGHTS = { math: 0.45, lezen: 0.30, taal: 0.25 };
const OEFENTOETS_ADVIES_THRESHOLDS = [25, 40, 55, 70, 85];

function sectionPct(section) {
  return section.total ? (section.correct / section.total) * 100 : 0;
}

function computeOefentoetsResults(questions, answers) {
  const sections = {
    math: { correct: 0, total: 0 },
    lezen: { correct: 0, total: 0 },
    taal: { correct: 0, total: 0 },
  };

  questions.forEach((q, i) => {
    const section = sections[q.section];
    if (!section) return;
    section.total += 1;
    if (answers[i]) section.correct += 1;
  });

  const mathPct = sectionPct(sections.math);
  const lezenPct = sectionPct(sections.lezen);
  const taalPct = sectionPct(sections.taal);
  const weighted =
    mathPct * OEFENTOETS_WEIGHTS.math +
    lezenPct * OEFENTOETS_WEIGHTS.lezen +
    taalPct * OEFENTOETS_WEIGHTS.taal;

  let adviesIndex = 0;
  OEFENTOETS_ADVIES_THRESHOLDS.forEach((threshold, i) => {
    if (weighted >= threshold) adviesIndex = i + 1;
  });
  adviesIndex = Math.min(adviesIndex, 5);

  const total = questions.length;
  const totalCorrect = answers.filter(Boolean).length;

  return {
    sections,
    mathPct,
    lezenPct,
    taalPct,
    weightedPct: Math.round(weighted),
    adviesIndex,
    totalCorrect,
    total,
    overallPct: total ? Math.round((totalCorrect / total) * 100) : 0,
  };
}
