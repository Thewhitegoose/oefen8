(function () {
  'use strict';

  function loadScore() {
    try {
      const raw = localStorage.getItem('groep8-score');
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        math: Number(parsed.math) || 0,
        taal: Number(parsed.taal) || 0,
        lezen: Number(parsed.lezen) || 0,
        cito: Number(parsed.cito) || 0,
      };
    } catch {
      return { math: 0, taal: 0, lezen: 0, cito: 0 };
    }
  }

  function showBootError(message) {
    const main = document.querySelector('.main');
    if (!main) return;
    const box = document.createElement('div');
    box.className = 'boot-error';
    box.innerHTML = `<strong>Site kon niet laden</strong><p>${message}</p><p><strong>Lokaal testen:</strong> dubbelklik <code>start-site.bat</code> in de map <code>groep8-site</code>, of open <code>index.html</code> direct in Chrome/Edge.</p><p>Als localhost niet werkt, probeer <code>http://localhost:8888</code> — poort 8080 kan vastlopen.</p>`;
    main.prepend(box);
  }

  if (typeof TRANSLATIONS === 'undefined' || typeof MATH_EXERCISES === 'undefined' || typeof TAAL_EXERCISES === 'undefined') {
    showBootError('Basisbestanden ontbreken (translations.js of exercises.js). Vernieuw de pagina of controleer of alle bestanden in dezelfde map staan.');
    return;
  }

  const hasCito = typeof CITO_EXERCISES !== 'undefined';
  const hasLezen = typeof LEZEN_EXERCISES !== 'undefined';
  const hasSubscription = typeof getPlan === 'function';

  let lang = localStorage.getItem('groep8-lang') || 'nl';
  let score = loadScore();
  let sub = hasSubscription ? loadSubscription() : {};

  const state = {
    math: { topic: null, index: 0, answered: false },
    taal: { topic: null, index: 0, answered: false },
    lezen: { topic: null, index: 0, answered: false },
    cito: { topic: null, index: 0, answered: false },
  };

  let oefentoetsState = null;
  let oefentoetsTimer = null;
  let aboutExpanded = false;

  const KINDS = [
    'math',
    'taal',
    ...(hasLezen ? ['lezen'] : []),
    ...(hasCito ? ['cito'] : []),
  ];

  function totalScore() {
    return score.math + score.taal + score.lezen + score.cito;
  }

  const t = (key) => {
    const parts = key.split('.');
    let val = TRANSLATIONS[lang];
    for (const p of parts) val = val?.[p];
    return val ?? key;
  };

  function countExercises(obj) {
    if (!obj) return 0;
    return Object.values(obj).reduce((n, arr) => n + arr.length, 0);
  }

  function normalizeAnswer(s) {
    return String(s)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(',', '.');
  }

  function refreshSubscription() {
    if (!hasSubscription) return;
    try {
      sub = loadSubscription();
      renderSubscriptionUI();
    } catch (err) {
      console.error('Subscription error:', err);
      localStorage.removeItem('groep8-subscription');
      sub = {};
      renderSubscriptionUI();
    }
  }

  function tf(key, vars) {
    let text = t(key);
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  }

  function renderSubscriptionUI() {
    if (!hasSubscription) return;

    const plan = getPlan(sub);
    const badge = document.getElementById('plan-badge');
    const upgradeBtn = document.getElementById('btn-upgrade');
    const freeBanner = document.getElementById('free-banner');
    const trialBtn = document.getElementById('btn-start-trial');
    const trialNote = document.getElementById('trial-used-note');
    const currentFree = document.getElementById('current-free');
    const unsubscribeBtn = document.getElementById('btn-unsubscribe');
    const subscribeBtn = document.getElementById('btn-subscribe');
    const cancelSubBtn = document.getElementById('btn-cancel-subscription');

    if (badge) {
      badge.hidden = false;
      badge.className = `plan-badge plan-${plan}`;
      if (plan === 'premium') badge.textContent = t('planPremiumLabel');
      else if (plan === 'trial') badge.textContent = tf('planTrialDaysLeft', { n: trialDaysLeft(sub) });
      else badge.textContent = t('planFreeLabel');
    }

    if (upgradeBtn) upgradeBtn.classList.toggle('hidden', plan === 'premium');
    if (unsubscribeBtn) unsubscribeBtn.classList.toggle('hidden', plan === 'free');
    if (freeBanner) freeBanner.classList.toggle('hidden', plan !== 'free');

    const trialUsed = !!sub.trialStartedAt;
    if (trialBtn) {
      trialBtn.classList.toggle('hidden', trialUsed || plan !== 'free');
      trialBtn.disabled = trialUsed;
    }
    if (trialNote) trialNote.classList.toggle('hidden', !trialUsed || plan !== 'free');
    if (currentFree) currentFree.classList.toggle('hidden', plan !== 'free');

    if (subscribeBtn) subscribeBtn.classList.toggle('hidden', plan === 'premium');
    if (cancelSubBtn) cancelSubBtn.classList.toggle('hidden', plan === 'free');

    renderCitoExerciseBanner();

    document.querySelector('.tab[data-tab="cito"]')?.classList.remove('tab-locked');
  }

  function openPricingModal() {
    refreshSubscription();
    document.getElementById('pricing-modal')?.classList.remove('hidden');
  }

  function closePricingModal() {
    document.getElementById('pricing-modal')?.classList.add('hidden');
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast-visible'));
    setTimeout(() => {
      toast.classList.remove('toast-visible');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function showPaywall(kind, topicId) {
    const all = getExercises(kind)?.[topicId]?.length || 0;
    const free = getTopicExerciseLimit(kind, topicId, sub);
    const extra = Math.max(0, all - free);
    const el = document.getElementById(`${kind}-paywall`);
    if (!el) return;
    el.innerHTML = `
      <div class="paywall-inner">
        <span class="paywall-icon">🔒</span>
        <h3>${t('paywallTitle')}</h3>
        <p>${tf('paywallText', { total: extra })}</p>
        <div class="paywall-actions">
          ${!sub.trialStartedAt ? `<button type="button" class="btn btn-primary" data-action="trial">${t('paywallTrial')}</button>` : ''}
          <button type="button" class="btn btn-premium" data-action="subscribe">${t('paywallSubscribe')}</button>
        </div>
      </div>`;
    el.classList.remove('hidden');
    el.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.action === 'trial') handleStartTrial();
        else handleSubscribe();
      });
    });
    document.getElementById(`${kind}-exercise`)?.querySelector('.exercise-card')?.classList.add('hidden');
    document.getElementById(`${kind}-next`)?.classList.add('hidden');
  }

  function hidePaywall(kind) {
    document.getElementById(`${kind}-paywall`)?.classList.add('hidden');
    document.getElementById(`${kind}-exercise`)?.querySelector('.exercise-card')?.classList.remove('hidden');
    document.getElementById(`${kind}-next`)?.classList.remove('hidden');
  }

  function handleStartTrial() {
    if (startFreeTrial()) {
      refreshSubscription();
      closePricingModal();
      applyTranslations();
      showToast(t('trialStarted'));
    } else {
      openPricingModal();
    }
  }

  function handleSubscribe() {
    activatePremium();
    refreshSubscription();
    closePricingModal();
    applyTranslations();
    showToast(t('subscribed'));
  }

  function handleUnsubscribe() {
    if (!window.confirm(t('unsubscribeConfirm'))) return;
    cancelSubscription();
    sub = loadSubscription();
    refreshSubscription();
    closePricingModal();
    applyTranslations();
    showToast(t('unsubscribed'));
  }

  function applyTranslations() {
    try {
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        const parts = key.split('.');
        let val = TRANSLATIONS[lang];
        for (const p of parts) val = val?.[p];
        if (val) el.textContent = val;
      });

      document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
      });

      renderInfoLists();
      renderAboutSection();
      renderCitoTimeline();
      renderDoorstroomBlock();
      renderTopicGrids();
      renderProgressHero();
      renderSubscriptionUI();
      renderCitoExerciseBanner();

      if (state.math.topic) renderExercise('math');
      if (state.taal.topic) renderExercise('taal');
      if (hasLezen && state.lezen.topic) renderExercise('lezen');
      if (hasCito && state.cito.topic) renderExercise('cito');
    } catch (err) {
      console.error(err);
      showBootError('Er ging iets mis bij het laden. Probeer Ctrl+F5 (hard refresh).');
    }
  }

  function renderProgressHero() {
    if (typeof getStreak !== 'function') return;
    const streakEl = document.getElementById('stat-streak');
    const pctEl = document.getElementById('stat-progress-pct');
    const heroText = document.getElementById('hero-progress-text');
    const streak = getStreak();
    const overall = getOverallProgress();
    if (streakEl) streakEl.textContent = streak;
    if (pctEl) pctEl.textContent = `${overall.pct}%`;
    if (heroText) {
      if (overall.total) {
        let text = tf('progressSummary', { pct: overall.pct, total: overall.total });
        if (streak) text += ` · ${tf('streakLabel', { n: streak })}`;
        heroText.textContent = text;
      } else {
        heroText.textContent = '';
      }
    }
  }

  function renderCitoTimeline() {
    const list = document.getElementById('cito-timeline-list');
    if (!list) return;
    const items = TRANSLATIONS[lang]?.citoTimelineItems || [];
    list.innerHTML = items.map((i) => `<li>${i}</li>`).join('');
  }

  function renderDoorstroomBlock() {
    const ladder = document.getElementById('niveau-ladder');
    const adviesList = document.getElementById('doorstroom-advies-list');
    const whenList = document.getElementById('doorstroom-when-list');
    if (!ladder) return;

    const niveaus = TRANSLATIONS[lang]?.doorstroomNiveauDetails || [];
    const advies = TRANSLATIONS[lang]?.doorstroomAdviesItems || [];
    const when = TRANSLATIONS[lang]?.doorstroomWhenItems || [];

    ladder.innerHTML = niveaus.map((n, i) => `
      <article class="niveau-step">
        <span class="niveau-num">${i + 1}</span>
        <div><strong>${n.name}</strong><p>${n.desc}</p></div>
      </article>`).join('');

    if (adviesList) {
      adviesList.innerHTML = advies.map((a) => {
        if (typeof a === 'string') return `<li>${a}</li>`;
        return `<li><strong>${a.cat}</strong> — ${a.desc}</li>`;
      }).join('');
    }
    if (whenList) whenList.innerHTML = when.map((a) => `<li>${a}</li>`).join('');
  }

  function renderAboutSection() {
    const title = document.getElementById('info-about-title');
    const lead = document.getElementById('info-about-lead');
    const body = document.getElementById('info-about-body');
    const extra = document.getElementById('info-about-extra');
    const moreBtn = document.getElementById('info-about-more');
    const howTitle = document.getElementById('info-how-title');
    const howBody = document.getElementById('info-how-body');
    if (!title || !lead || !body) return;

    const dict = TRANSLATIONS[lang] || {};
    title.textContent = t('infoAboutTitle');
    lead.textContent = t('infoAboutLead');
    const paragraphs = dict.infoAboutParagraphs || [];
    const moreParagraphs = dict.infoAboutMoreParagraphs || [];
    body.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join('');
    if (extra) {
      extra.innerHTML = moreParagraphs.map((p) => `<p>${p}</p>`).join('');
      extra.classList.toggle('hidden', !aboutExpanded);
    }
    if (moreBtn) {
      moreBtn.classList.toggle('hidden', moreParagraphs.length === 0);
      moreBtn.setAttribute('aria-expanded', aboutExpanded ? 'true' : 'false');
      moreBtn.textContent = aboutExpanded ? t('infoReadLess') : t('infoReadMore');
    }
    if (howTitle) howTitle.textContent = t('infoHowTitle');
    if (howBody) {
      const howParagraphs = dict.infoHowParagraphs || [];
      howBody.innerHTML = howParagraphs.map((p) => `<p>${p}</p>`).join('');
    }
  }

  function renderInfoLists() {
    const mathList = document.getElementById('info-math-list');
    const taalList = document.getElementById('info-taal-list');
    if (mathList) {
      mathList.innerHTML = (TRANSLATIONS[lang].infoMathItems || []).map((i) => `<li>${i}</li>`).join('');
    }
    if (taalList) {
      taalList.innerHTML = (TRANSLATIONS[lang].infoTaalItems || []).map((i) => `<li>${i}</li>`).join('');
    }
  }

  function renderCitoExerciseBanner() {
    if (!hasSubscription) return;
    const section = document.getElementById('cito-exercises-section');
    const banner = document.getElementById('cito-exercises-banner');
    const printToolbar = section?.querySelector('.print-toolbar');
    const topicGrid = document.getElementById('cito-topics');
    const exerciseArea = document.getElementById('cito-exercise');
    const locked = typeof areCitoExercisesLocked === 'function' ? areCitoExercisesLocked(sub) : !isPremium(sub);

    if (section) section.classList.toggle('cito-exercises-locked', locked);
    if (banner) banner.classList.toggle('hidden', !locked);
    if (printToolbar) printToolbar.classList.toggle('hidden', locked);
    if (topicGrid) topicGrid.classList.toggle('hidden', locked);
    if (exerciseArea && locked) {
      exerciseArea.classList.add('hidden');
      state.cito = { topic: null, index: 0, answered: false };
    }

    if (!locked) return;
    const upgradeBtn = document.getElementById('cito-exercises-upgrade');
    if (upgradeBtn && !upgradeBtn.dataset.bound) {
      upgradeBtn.dataset.bound = '1';
      upgradeBtn.addEventListener('click', openPricingModal);
    }
  }

  function renderTopicGrids() {
    renderTopicGrid('math', MATH_EXERCISES, 'math-topics');
    renderTopicGrid('taal', TAAL_EXERCISES, 'taal-topics');
    if (hasLezen) {
      renderTopicGrid('lezen', LEZEN_EXERCISES, 'lezen-topics');
    }
    if (hasCito) {
      renderTopicGrid('cito', CITO_EXERCISES, 'cito-topics');
    }
    const statMath = document.getElementById('stat-math');
    const statTaal = document.getElementById('stat-taal');
    const statLezen = document.getElementById('stat-lezen');
    const statCito = document.getElementById('stat-cito');
    const statScore = document.getElementById('stat-score');
    const premium = hasSubscription && isPremium(sub);
    if (statMath) {
      statMath.textContent = premium
        ? countExercises(MATH_EXERCISES)
        : hasSubscription
          ? `${SUBSCRIPTION_CONFIG.FREE_EXERCISES_PER_TOPIC * (SUBSCRIPTION_CONFIG.FREE_TOPICS.math?.length || 0)} / ${countExercises(MATH_EXERCISES)}`
          : countExercises(MATH_EXERCISES);
    }
    if (statTaal) {
      statTaal.textContent = premium
        ? countExercises(TAAL_EXERCISES)
        : hasSubscription
          ? `${SUBSCRIPTION_CONFIG.FREE_EXERCISES_PER_TOPIC * (SUBSCRIPTION_CONFIG.FREE_TOPICS.taal?.length || 0)} / ${countExercises(TAAL_EXERCISES)}`
          : countExercises(TAAL_EXERCISES);
    }
    if (statLezen && hasLezen) {
      statLezen.textContent = premium
        ? countExercises(LEZEN_EXERCISES)
        : hasSubscription
          ? `${SUBSCRIPTION_CONFIG.FREE_EXERCISES_PER_TOPIC * (SUBSCRIPTION_CONFIG.FREE_TOPICS.lezen?.length || 0)} / ${countExercises(LEZEN_EXERCISES)}`
          : countExercises(LEZEN_EXERCISES);
    }
    if (statCito) {
      statCito.textContent = premium && hasCito
        ? countExercises(CITO_EXERCISES)
        : hasSubscription && hasCito
          ? `0 / ${countExercises(CITO_EXERCISES)}`
          : (hasCito ? countExercises(CITO_EXERCISES) : '0');
    }
    if (statScore) statScore.textContent = totalScore();
    renderProgressHero();
  }

  function renderTopicGrid(kind, exercises, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !exercises) return;

    container.innerHTML = Object.keys(exercises).map((id) => {
      const topic = TRANSLATIONS[lang]?.topics?.[id] || { title: id, desc: '' };
      const total = exercises[id].length;
      const locked = hasSubscription && isTopicLocked(kind, id, sub);
      const accessible = hasSubscription
        ? getAccessibleExercises(exercises, kind, id, sub).length
        : total;
      const countLabel = locked
        ? t('topicLockedHint')
        : ((hasSubscription && isPremium(sub)) ? tf('topicPremiumCount', { n: total }) : (hasSubscription ? tf('topicFreeCount', { n: accessible }) : `${total} ${t('questions')}`));
      const lockClass = locked ? ' topic-locked' : (hasSubscription && !isPremium(sub) ? ' topic-free-limited' : '');
      const prog = typeof getTopicProgress === 'function' ? getTopicProgress(kind, id) : null;
      const progHtml = prog?.total
        ? `<span class="topic-progress">${tf('topicProgress', { pct: prog.pct, correct: prog.correct, total: prog.total })}</span>`
        : '';
      return `
        <article class="topic-card ${kind}${lockClass}" data-kind="${kind}" data-topic="${id}" data-locked="${locked}">
          ${locked ? '<span class="topic-lock-badge">🔒</span>' : ''}
          <div class="topic-icon">${TOPIC_ICONS[id] || '📌'}</div>
          <h3>${topic.title}</h3>
          <p>${topic.desc}</p>
          ${progHtml}
          <span class="topic-count">${countLabel}${!locked && hasSubscription && !isPremium(sub) ? ` <span class="topic-count-muted">(${total} ${t('questions')})</span>` : ''}</span>
          <div class="topic-card-actions">
            <button type="button" class="topic-print-btn" data-kind="${kind}" data-topic="${id}" ${hasSubscription && !canPrint(kind, id, sub) ? 'disabled' : ''}>🖨️ ${t('print')}</button>
          </div>
        </article>`;
    }).join('');

    container.querySelectorAll('.topic-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.topic-print-btn')) return;
        if (card.dataset.locked === 'true') {
          openPricingModal();
          return;
        }
        openTopic(card.dataset.kind, card.dataset.topic);
      });
    });

    container.querySelectorAll('.topic-print-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!canPrint(btn.dataset.kind, btn.dataset.topic, sub)) {
          showToast(t('printLocked'));
          openPricingModal();
          return;
        }
        printTopic(btn.dataset.kind, btn.dataset.topic);
      });
    });
  }

  function getTopicExercises(kind, topicId) {
    const all = getExercises(kind);
    if (kind === 'cito' && hasSubscription && areCitoExercisesLocked(sub)) return [];
    if (!hasSubscription) return all?.[topicId] || [];
    return getAccessibleExercises(all, kind, topicId, sub);
  }

  function openTopic(kind, topicId) {
    if (hasSubscription && isTopicLocked(kind, topicId, sub)) {
      openPricingModal();
      return;
    }
    state[kind] = { topic: topicId, index: 0, answered: false };
    document.getElementById(`${kind}-topics`)?.classList.add('hidden');
    document.getElementById(`${kind}-exercise`)?.classList.remove('hidden');
    hidePaywall(kind);
    renderExercise(kind);
  }

  function closeTopic(kind) {
    state[kind] = { topic: null, index: 0, answered: false };
    document.getElementById(`${kind}-topics`)?.classList.remove('hidden');
    document.getElementById(`${kind}-exercise`)?.classList.add('hidden');
    renderTopicGrids();
  }

  function getExercises(kind) {
    if (kind === 'math') return MATH_EXERCISES;
    if (kind === 'taal') return TAAL_EXERCISES;
    if (kind === 'lezen') return LEZEN_EXERCISES;
    return CITO_EXERCISES;
  }

  function getSectionTitle(kind) {
    if (kind === 'math') return t('mathTitle');
    if (kind === 'taal') return t('taalTitle');
    if (kind === 'lezen') return t('lezenTitle');
    return t('citoTitle');
  }

  function renderExercise(kind) {
    const { topic, index } = state[kind];
    const exercises = getTopicExercises(kind, topic);
    if (!exercises?.[index]) {
      if (hasSubscription && !isPremium(sub)) showPaywall(kind, topic);
      return;
    }

    const ex = getExercises(kind)?.[topic]?.[index];
    if (!ex) return;
    const topicLabel = TRANSLATIONS[lang]?.topics?.[topic]?.title || topic;

    document.getElementById(`${kind}-badge`).textContent = topicLabel;
    document.getElementById(`${kind}-question`).textContent = ex.q[lang];
    document.getElementById(`${kind}-question`).classList.toggle('lezen-question', kind === 'lezen' || kind === 'cito');

    const area = document.getElementById(`${kind}-answer-area`);
    area.innerHTML = '';

    if (ex.type === 'input') {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'answer-input';
      input.id = `${kind}-input`;
      input.autocomplete = 'off';
      if (ex.hint) input.placeholder = ex.hint[lang];
      area.appendChild(input);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkAnswer(kind);
      });
    } else {
      ex.choices.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.dataset.index = i;
        btn.textContent = choice[lang];
        btn.addEventListener('click', () => {
          if (state[kind].answered) return;
          area.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
        area.appendChild(btn);
      });
    }

    const feedback = document.getElementById(`${kind}-feedback`);
    feedback.classList.add('hidden');
    feedback.className = 'feedback hidden';
    state[kind].answered = false;

    const total = exercises.length;
    const pct = ((index + 1) / total) * 100;
    document.getElementById(`${kind}-progress`).style.width = `${pct}%`;
    document.getElementById(`${kind}-progress-text`).textContent = `${index + 1} / ${total}`;
  }

  function checkAnswer(kind) {
    if (state[kind].answered) return;

    const { topic, index } = state[kind];
    const ex = getExercises(kind)?.[topic]?.[index];
    if (!ex) return;

    const feedback = document.getElementById(`${kind}-feedback`);
    let correct = false;
    let displayAnswer = '';

    if (ex.type === 'input') {
      const input = document.getElementById(`${kind}-input`);
      const val = input?.value;
      if (!val?.trim()) {
        feedback.textContent = t('enterAnswer');
        feedback.className = 'feedback wrong';
        feedback.classList.remove('hidden');
        return;
      }
      const normalized = normalizeAnswer(val);
      const answers = [ex.answer, ...(ex.altAnswers || [])].map(normalizeAnswer);
      correct = answers.includes(normalized);
      displayAnswer = ex.answer;
    } else {
      const selected = document.querySelector(`#${kind}-answer-area .choice-btn.selected`);
      if (!selected) {
        feedback.textContent = t('pickAnswer');
        feedback.className = 'feedback wrong';
        feedback.classList.remove('hidden');
        return;
      }
      const idx = parseInt(selected.dataset.index, 10);
      correct = idx === ex.answer;
      displayAnswer = ex.choices[ex.answer][lang];

      document.querySelectorAll(`#${kind}-answer-area .choice-btn`).forEach((btn, i) => {
        btn.classList.remove('selected');
        if (i === ex.answer) btn.classList.add('correct');
        else if (i === idx && !correct) btn.classList.add('wrong');
      });
    }

    state[kind].answered = true;

    if (correct) {
      feedback.textContent = t('correct');
      feedback.className = 'feedback correct';
      score[kind] = (score[kind] || 0) + 1;
      localStorage.setItem('groep8-score', JSON.stringify(score));
      const statScore = document.getElementById('stat-score');
      if (statScore) statScore.textContent = totalScore();
    } else {
      feedback.textContent = `${t('wrong')} ${t('correctAnswer')} ${displayAnswer}`;
      feedback.className = 'feedback wrong';
    }
    if (typeof recordTopicAnswer === 'function') {
      recordTopicAnswer(kind, topic, correct);
      renderProgressHero();
    }
    feedback.classList.remove('hidden');
  }

  function nextQuestion(kind) {
    const { topic, index } = state[kind];
    const exercises = getTopicExercises(kind, topic);
    if (!exercises || index + 1 >= exercises.length) {
      if (hasSubscription && !isPremium(sub)) {
        showPaywall(kind, topic);
        return;
      }
      closeTopic(kind);
      return;
    }
    state[kind].index++;
    state[kind].answered = false;
    renderExercise(kind);
  }

  const CHOICE_LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPrintAnswer(ex) {
    if (ex.type === 'input') return ex.answer;
    return `${CHOICE_LETTERS[ex.answer]}) ${ex.choices[ex.answer][lang]}`;
  }

  function buildPrintSheet(kind, topicId, withAnswers) {
    const exercises = getExercises(kind)[topicId];
    if (hasSubscription && !canPrint(kind, topicId, sub)) return '';
    const topicTitle = TRANSLATIONS[lang]?.topics?.[topicId]?.title || topicId;
    const sectionTitle = getSectionTitle(kind);
    const today = new Date().toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB');

    const questionsHtml = exercises.map((ex, i) => {
      const qText = escapeHtml(ex.q[lang]);
      let body = '';

      if (ex.type === 'choice') {
        const choices = ex.choices.map((c, ci) =>
          `<li><span class="print-choice-letter">${CHOICE_LETTERS[ci]})</span>${escapeHtml(c[lang])}</li>`
        ).join('');
        body = `<ul class="print-choices">${choices}</ul>`;
      } else {
        body = `<div class="print-answer-line">${t('printAnswer')}: </div>`;
      }

      return `
        <li class="print-q">
          <p class="print-q-text"><span class="print-q-num">${i + 1}.</span>${qText}</p>
          ${body}
        </li>`;
    }).join('');

    const answersHtml = withAnswers
      ? `
        <section class="print-answer-key">
          <h2>${t('printAnswerKey')}</h2>
          <ol class="print-answers-list">
            ${exercises.map((ex, i) =>
              `<li><strong>${i + 1}.</strong> ${escapeHtml(getPrintAnswer(ex))}</li>`
            ).join('')}
          </ol>
        </section>`
      : '';

    return `
      <article class="print-doc">
        <header class="print-header">
          <h1>${escapeHtml(t('printGroep8'))} — ${escapeHtml(topicTitle)}</h1>
          <h2>${escapeHtml(sectionTitle)}</h2>
          <div class="print-meta">
            <span>${escapeHtml(t('printName'))}: </span>
            <span>${escapeHtml(t('printDate'))}: ${escapeHtml(today)}</span>
          </div>
        </header>
        <ul class="print-questions">${questionsHtml}</ul>
        ${answersHtml}
        <p class="print-footer-note">${escapeHtml(TRANSLATIONS[lang].footer)}</p>
      </article>`;
  }

  function printTopic(kind, topicId) {
    if (hasSubscription && !canPrint(kind, topicId, sub)) {
      showToast(t('printLocked'));
      openPricingModal();
      return;
    }
    const withAnswers = document.getElementById(`${kind}-print-answers`)?.checked ?? false;
    const root = document.getElementById('print-root');
    root.innerHTML = buildPrintSheet(kind, topicId, withAnswers);
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('print-active');

    const cleanup = () => {
      document.body.classList.remove('print-active');
      root.innerHTML = '';
      root.setAttribute('aria-hidden', 'true');
      window.removeEventListener('afterprint', cleanup);
    };

    window.addEventListener('afterprint', cleanup);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => window.print());
    });
  }

  function printCurrentTopic(kind) {
    const topicId = state[kind].topic;
    if (topicId) printTopic(kind, topicId);
  }

  function openOefentoetsModal() {
    if (hasSubscription && !isPremium(sub)) {
      showToast(t('oefentoetsLocked'));
      openPricingModal();
      return;
    }
    document.getElementById('oefentoets-intro')?.classList.remove('hidden');
    document.getElementById('oefentoets-active')?.classList.add('hidden');
    document.getElementById('oefentoets-results')?.classList.add('hidden');
    const adviesEl = document.getElementById('oefentoets-advies');
    if (adviesEl) adviesEl.innerHTML = '';
    document.getElementById('oefentoets-modal')?.classList.remove('hidden');
  }

  function closeOefentoetsModal() {
    clearInterval(oefentoetsTimer);
    oefentoetsTimer = null;
    oefentoetsState = null;
    document.getElementById('oefentoets-modal')?.classList.add('hidden');
  }

  function getOefentoetsSectionLabel(section) {
    if (section === 'math') return t('oefentoetsSectionMath');
    if (section === 'lezen') return t('oefentoetsSectionLezen');
    return t('oefentoetsSectionTaal');
  }

  function getOefentoetsExercise(item) {
    if (item.section === 'math') return MATH_EXERCISES[item.topicId][item.index];
    if (item.section === 'lezen') return LEZEN_EXERCISES[item.topicId][item.index];
    return TAAL_EXERCISES[item.topicId][item.index];
  }

  function renderOefentoetsQuestion() {
    if (!oefentoetsState) return;
    const item = oefentoetsState.questions[oefentoetsState.index];
    const ex = getOefentoetsExercise(item);
    document.getElementById('oefentoets-section').textContent = getOefentoetsSectionLabel(item.section);
    const qEl = document.getElementById('oefentoets-question');
    qEl.textContent = ex.q[lang];
    qEl.classList.add('lezen-question');
    document.getElementById('oefentoets-qnum').textContent =
      `${oefentoetsState.index + 1} / ${oefentoetsState.questions.length}`;

    const area = document.getElementById('oefentoets-answer');
    area.innerHTML = '';
    if (ex.type === 'input') {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'answer-input';
      input.id = 'oefentoets-input';
      area.appendChild(input);
    } else {
      ex.choices.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.dataset.index = i;
        btn.textContent = choice[lang];
        btn.addEventListener('click', () => {
          area.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
        area.appendChild(btn);
      });
    }

    const nextBtn = document.getElementById('oefentoets-next');
    if (nextBtn) {
      nextBtn.textContent = oefentoetsState.index + 1 >= oefentoetsState.questions.length
        ? t('oefentoetsFinish')
        : t('oefentoetsNext');
    }
  }

  function saveOefentoetsAnswer() {
    const item = oefentoetsState.questions[oefentoetsState.index];
    if (oefentoetsState.answers[oefentoetsState.index] !== undefined) return;
    const ex = getOefentoetsExercise(item);
    let correct = false;
    if (ex.type === 'input') {
      const val = document.getElementById('oefentoets-input')?.value;
      const answers = [ex.answer, ...(ex.altAnswers || [])].map(normalizeAnswer);
      correct = answers.includes(normalizeAnswer(val || ''));
    } else {
      const selected = document.querySelector('#oefentoets-answer .choice-btn.selected');
      if (selected) correct = parseInt(selected.dataset.index, 10) === ex.answer;
    }
    oefentoetsState.answers[oefentoetsState.index] = correct;
    if (typeof recordTopicAnswer === 'function') {
      recordTopicAnswer(item.section, item.topicId, correct);
    }
  }

  function finishOefentoets() {
    clearInterval(oefentoetsTimer);
    oefentoetsTimer = null;
    saveOefentoetsAnswer();
    const results = typeof computeOefentoetsResults === 'function'
      ? computeOefentoetsResults(oefentoetsState.questions, oefentoetsState.answers)
      : {
          totalCorrect: oefentoetsState.answers.filter(Boolean).length,
          total: oefentoetsState.questions.length,
          overallPct: 0,
          adviesIndex: 0,
          sections: {},
          weightedPct: 0,
        };
    if (!results.total) {
      results.overallPct = 0;
    } else if (results.overallPct === undefined) {
      results.overallPct = Math.round((results.totalCorrect / results.total) * 100);
    }

    document.getElementById('oefentoets-active')?.classList.add('hidden');
    document.getElementById('oefentoets-results')?.classList.remove('hidden');
    document.getElementById('oefentoets-score').textContent =
      tf('oefentoetsScore', {
        correct: results.totalCorrect,
        total: results.total,
        pct: results.overallPct,
      });

    const adviesEl = document.getElementById('oefentoets-advies');
    if (adviesEl) {
      const adviesItems = TRANSLATIONS[lang]?.doorstroomAdviesItems || [];
      const advies = adviesItems[results.adviesIndex] || adviesItems[0];
      const sectionRows = [
        { label: t('oefentoetsSectionMath'), ...results.sections.math },
        { label: t('oefentoetsSectionLezen'), ...results.sections.lezen },
        { label: t('oefentoetsSectionTaal'), ...results.sections.taal },
      ].filter((row) => row.total > 0);

      adviesEl.innerHTML = `
        <p class="oefentoets-advies-lead">${t('oefentoetsAdviesIntro')}</p>
        <ul class="oefentoets-section-scores">
          ${sectionRows.map((row) => `<li>${tf('oefentoetsSectionScore', {
            label: row.label,
            correct: row.correct,
            total: row.total,
            pct: Math.round((row.correct / row.total) * 100),
          })}</li>`).join('')}
        </ul>
        <p class="oefentoets-weighted">${tf('oefentoetsWeighted', { pct: results.weightedPct })}</p>
        ${advies ? `
          <div class="oefentoets-advies-card">
            <span class="oefentoets-advies-label">${t('oefentoetsAdviesTitle')}</span>
            <strong class="oefentoets-advies-cat">${advies.cat}</strong>
            <p class="oefentoets-advies-desc">${advies.desc}</p>
          </div>` : ''}
        <p class="oefentoets-advies-note">${t('oefentoetsAdviesNote')}</p>
      `;
    }

    renderProgressHero();
    renderTopicGrids();
  }

  function tickOefentoets() {
    if (!oefentoetsState) return;
    const left = Math.max(0, Math.ceil((oefentoetsState.endAt - Date.now()) / 1000));
    const timerEl = document.getElementById('oefentoets-timer');
    if (timerEl && typeof formatOefentoetsTime === 'function') {
      timerEl.textContent = formatOefentoetsTime(left);
    }
    if (left <= 0) finishOefentoets();
  }

  function startOefentoets() {
    if (typeof buildOefentoets !== 'function') return;
    oefentoetsState = {
      questions: buildOefentoets(),
      index: 0,
      answers: [],
      endAt: Date.now() + OEFENTOETS_CONFIG.DURATION_SECONDS * 1000,
    };
    document.getElementById('oefentoets-intro')?.classList.add('hidden');
    document.getElementById('oefentoets-results')?.classList.add('hidden');
    document.getElementById('oefentoets-active')?.classList.remove('hidden');
    renderOefentoetsQuestion();
    tickOefentoets();
    oefentoetsTimer = setInterval(tickOefentoets, 1000);
  }

  function nextOefentoetsQuestion() {
    if (!oefentoetsState) return;
    saveOefentoetsAnswer();
    if (oefentoetsState.index + 1 >= oefentoetsState.questions.length) {
      finishOefentoets();
      return;
    }
    oefentoetsState.index += 1;
    renderOefentoetsQuestion();
  }

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((tb) => {
        tb.classList.remove('active');
        tb.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(`panel-${tab.dataset.tab}`)?.classList.add('active');
      KINDS.forEach((kind) => {
        if (state[kind].topic) closeTopic(kind);
      });
    });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      localStorage.setItem('groep8-lang', lang);
      applyTranslations();
    });
  });

  KINDS.forEach((kind) => {
    const back = document.getElementById(`${kind}-back`);
    const check = document.getElementById(`${kind}-check`);
    const next = document.getElementById(`${kind}-next`);
    const print = document.getElementById(`${kind}-print`);
    if (back) back.addEventListener('click', () => closeTopic(kind));
    if (check) check.addEventListener('click', () => checkAnswer(kind));
    if (next) next.addEventListener('click', () => nextQuestion(kind));
    if (print) print.addEventListener('click', () => printCurrentTopic(kind));
  });

  document.getElementById('info-about-more')?.addEventListener('click', () => {
    aboutExpanded = !aboutExpanded;
    renderAboutSection();
  });
  document.getElementById('btn-upgrade')?.addEventListener('click', openPricingModal);
  document.getElementById('free-banner-upgrade')?.addEventListener('click', openPricingModal);
  document.getElementById('pricing-close')?.addEventListener('click', closePricingModal);
  document.getElementById('pricing-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'pricing-modal') closePricingModal();
  });
  document.getElementById('btn-start-trial')?.addEventListener('click', handleStartTrial);
  document.getElementById('btn-subscribe')?.addEventListener('click', handleSubscribe);
  document.getElementById('btn-unsubscribe')?.addEventListener('click', handleUnsubscribe);
  document.getElementById('btn-cancel-subscription')?.addEventListener('click', handleUnsubscribe);

  document.getElementById('btn-oefentoets')?.addEventListener('click', openOefentoetsModal);
  document.getElementById('oefentoets-close')?.addEventListener('click', closeOefentoetsModal);
  document.getElementById('oefentoets-start')?.addEventListener('click', startOefentoets);
  document.getElementById('oefentoets-quit')?.addEventListener('click', closeOefentoetsModal);
  document.getElementById('oefentoets-next')?.addEventListener('click', nextOefentoetsQuestion);
  document.getElementById('oefentoets-done')?.addEventListener('click', closeOefentoetsModal);
  document.getElementById('oefentoets-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'oefentoets-modal') closeOefentoetsModal();
  });

  if (!hasLezen) {
    document.querySelector('.tab[data-tab="lezen"]')?.remove();
    document.getElementById('panel-lezen')?.remove();
  }

  if (!hasCito) {
    document.querySelector('.tab[data-tab="cito"]')?.remove();
    document.getElementById('panel-cito')?.remove();
  }

  applyTranslations();
  if (typeof initCookieBanner === 'function') initCookieBanner(t);
})();
