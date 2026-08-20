// Subscription & free-trial logic (demo — no real payment)
const SUBSCRIPTION_CONFIG = {
  FREE_EXERCISES_PER_TOPIC: 2,
  FREE_TOPICS: {
    math: ['breuken', 'procenten'],
    taal: ['spelling', 'werkwoorden'],
    lezen: ['korte_teksten'],
    cito: [],
  },
  TRIAL_DAYS: 2,
  PREMIUM_MONTHS: 1,
  STORAGE_KEY: 'groep8-subscription',
};

function loadSubscription() {
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_CONFIG.STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveSubscription(data) {
  localStorage.setItem(SUBSCRIPTION_CONFIG.STORAGE_KEY, JSON.stringify(data));
}

function isTrialActive(sub) {
  if (!sub?.trialStartedAt) return false;
  const end = new Date(sub.trialStartedAt);
  end.setDate(end.getDate() + SUBSCRIPTION_CONFIG.TRIAL_DAYS);
  return Date.now() < end.getTime();
}

function isPremiumActive(sub) {
  if (!sub?.premiumUntil) return false;
  return Date.now() < new Date(sub.premiumUntil).getTime();
}

function getPlan(sub) {
  sub = sub ?? loadSubscription();
  if (isPremiumActive(sub)) return 'premium';
  if (isTrialActive(sub)) return 'trial';
  return 'free';
}

function isPremium(sub) {
  return getPlan(sub ?? loadSubscription()) !== 'free';
}

function trialDaysLeft(sub) {
  sub = sub ?? loadSubscription();
  if (!isTrialActive(sub)) return 0;
  const end = new Date(sub.trialStartedAt);
  end.setDate(end.getDate() + SUBSCRIPTION_CONFIG.TRIAL_DAYS);
  return Math.max(0, Math.ceil((end - Date.now()) / 86400000));
}

function startFreeTrial() {
  const sub = loadSubscription();
  if (sub.trialStartedAt || isPremiumActive(sub)) return false;
  sub.trialStartedAt = new Date().toISOString();
  saveSubscription(sub);
  return true;
}

function activatePremium() {
  const sub = loadSubscription();
  const until = new Date();
  until.setMonth(until.getMonth() + SUBSCRIPTION_CONFIG.PREMIUM_MONTHS);
  sub.premiumUntil = until.toISOString();
  saveSubscription(sub);
  return true;
}

function cancelSubscription() {
  const sub = loadSubscription();
  delete sub.premiumUntil;
  if (sub.trialStartedAt && isTrialActive(sub)) {
    const past = new Date();
    past.setDate(past.getDate() - SUBSCRIPTION_CONFIG.TRIAL_DAYS - 1);
    sub.trialStartedAt = past.toISOString();
  }
  saveSubscription(sub);
  return true;
}

function isTopicLocked(kind, topicId, sub) {
  if (isPremium(sub)) return false;
  if (kind === 'cito') return true;
  const allowed = SUBSCRIPTION_CONFIG.FREE_TOPICS[kind] || [];
  return !allowed.includes(topicId);
}

function getTopicExerciseLimit(kind, topicId, sub) {
  if (isPremium(sub)) return Infinity;
  if (kind === 'cito') return 0;
  if (isTopicLocked(kind, topicId, sub)) return 0;
  return SUBSCRIPTION_CONFIG.FREE_EXERCISES_PER_TOPIC;
}

function getAccessibleExercises(exercises, kind, topicId, sub) {
  if (!exercises?.[topicId]) return [];
  const all = exercises[topicId];
  const limit = getTopicExerciseLimit(kind, topicId, sub);
  if (limit === Infinity) return all;
  return all.slice(0, limit);
}

function canPrint(kind, topicId, sub) {
  return isPremium(sub);
}

function isCitoLocked(sub) {
  return false;
}

function areCitoExercisesLocked(sub) {
  return !isPremium(sub);
}
