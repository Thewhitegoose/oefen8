// Progress & streak tracking (localStorage)
const PROGRESS_STORAGE_KEY = 'groep8-progress';
const STREAK_STORAGE_KEY = 'groep8-streak';

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadProgressData() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgressData(data) {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
}

function loadStreakData() {
  try {
    const raw = localStorage.getItem(STREAK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : { count: 0, lastDate: null };
  } catch {
    return { count: 0, lastDate: null };
  }
}

function saveStreakData(data) {
  localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(data));
}

function topicKey(kind, topicId) {
  return `${kind}:${topicId}`;
}

function getTopicProgress(kind, topicId) {
  const data = loadProgressData();
  const entry = data[topicKey(kind, topicId)] || { correct: 0, total: 0 };
  const pct = entry.total ? Math.round((entry.correct / entry.total) * 100) : 0;
  return { ...entry, pct };
}

function recordTopicAnswer(kind, topicId, correct) {
  const data = loadProgressData();
  const key = topicKey(kind, topicId);
  if (!data[key]) data[key] = { correct: 0, total: 0 };
  data[key].total += 1;
  if (correct) data[key].correct += 1;
  saveProgressData(data);
  updateStreak();
  return data[key];
}

function updateStreak() {
  const streak = loadStreakData();
  const today = todayKey();
  if (streak.lastDate === today) return streak;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = yesterday.toISOString().slice(0, 10);

  if (streak.lastDate === yKey) {
    streak.count += 1;
  } else {
    streak.count = 1;
  }
  streak.lastDate = today;
  saveStreakData(streak);
  return streak;
}

function getStreak() {
  const streak = loadStreakData();
  const today = todayKey();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = yesterday.toISOString().slice(0, 10);

  if (streak.lastDate === today || streak.lastDate === yKey) {
    return streak.count || 0;
  }
  return 0;
}

function getOverallProgress() {
  const data = loadProgressData();
  let correct = 0;
  let total = 0;
  Object.values(data).forEach((e) => {
    correct += e.correct || 0;
    total += e.total || 0;
  });
  return { correct, total, pct: total ? Math.round((correct / total) * 100) : 0 };
}
