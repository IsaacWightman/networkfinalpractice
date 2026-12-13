(() => {
  'use strict';

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const CATALOG = window.QUIZ_CATALOG || [];
  const CATALOG_MAP = new Map(CATALOG.map(q => [q.id, q]));

  let activeQuiz = CATALOG[0] || null;
  let QUESTION_MAP = new Map();
  let SECTION_MAP = new Map();

  let state = null;
  let selectedMode = 'practice';
  let navFilter = 'all';
  let reviewFilter = 'incorrect';
  let timerInterval = null;

  const $ = (id) => document.getElementById(id);

  function storageKeyFor(quizId) {
    const q = CATALOG_MAP.get(quizId);
    const ver = (q && q.version) ? q.version : 1;
    return `exam_practice_hub_${quizId}_v${ver}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return safe;
  }

  function formatClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatDurationShort(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return m ? `${h}h ${m}m` : `${h}h`;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeBlank(val) {
    return String(val || '')
      .trim()
      .toLowerCase()
      .replace(/,/g, '')
      .replace(/\s+/g, ' ');
  }

  function getQuestionType(q) {
    return q.type || 'single';
  }

  function hasSelection(q, sel) {
    if (sel === undefined || sel === null) return false;
    const t = getQuestionType(q);
    if (t === 'single') return typeof sel === 'number';
    if (t === 'multi') return Array.isArray(sel) && sel.length > 0;
    if (t === 'blank') return Array.isArray(sel) && sel.length === q.blanks.length && sel.every(v => String(v || '').trim().length > 0);
    if (t === 'match') return Array.isArray(sel) && sel.length === q.items.length && sel.every(v => typeof v === 'number' && v >= 0);
    return false;
  }

  function isAnswerCorrect(q, sel) {
    if (!hasSelection(q, sel)) return false;
    const t = getQuestionType(q);
    if (t === 'single') {
      return sel === q.answer;
    }
    if (t === 'multi') {
      const target = [...q.answers].sort((a, b) => a - b);
      const chosen = [...new Set(sel)].sort((a, b) => a - b);
      return target.length === chosen.length && target.every((v, i) => v === chosen[i]);
    }
    if (t === 'blank') {
      return q.blanks.every((acceptedList, idx) => {
        const userNorm = normalizeBlank(sel[idx]);
        return acceptedList.some(acc => normalizeBlank(acc) === userNorm);
      });
    }
    if (t === 'match') {
      return q.items.every((item, idx) => sel[idx] === item.answer);
    }
    return false;
  }

  function formatCorrectSummary(q) {
    const t = getQuestionType(q);
    if (t === 'single') {
      return `${LETTERS[q.answer]}. ${q.options[q.answer]}`;
    }
    if (t === 'multi') {
      return q.answers.map(i => `${LETTERS[i]}. ${q.options[i]}`).join(' · ');
    }
    if (t === 'blank') {
      return q.blanks.map((arr, i) => q.blanks.length > 1 ? `Blank ${i + 1}: ${arr[0]}` : arr[0]).join(' · ');
    }
    if (t === 'match') {
      return q.items.map(it => `${it.prompt} → ${q.choices[it.answer]}`).join(' | ');
    }
    return '';
  }

  function formatUserSummary(q, sel) {
    if (!hasSelection(q, sel)) return '—';
    const t = getQuestionType(q);
    if (t === 'single') return `${LETTERS[sel]}. ${q.options[sel]}`;
    if (t === 'multi') return [...sel].sort((a, b) => a - b).map(i => `${LETTERS[i]}. ${q.options[i]}`).join(' · ');
    if (t === 'blank') return sel.map((v, i) => q.blanks.length > 1 ? `Blank ${i + 1}: ${v}` : v).join(' · ');
    if (t === 'match') return q.items.map((it, i) => `${it.prompt} → ${sel[i] >= 0 ? q.choices[sel[i]] : '—'}`).join(' | ');
    return '—';
  }

  function formatDeltaBadge(q, sel, right) {
    if (right) return 'Correct';
    const t = getQuestionType(q);
    if (t === 'single') {
      const chosen = typeof sel === 'number' ? LETTERS[sel] : '—';
      return `${chosen} → ${LETTERS[q.answer]}`;
    }
    if (t === 'multi') {
      const chosen = Array.isArray(sel) && sel.length ? [...sel].sort((a, b) => a - b).map(i => LETTERS[i]).join(',') : '—';
      const expected = [...q.answers].sort((a, b) => a - b).map(i => LETTERS[i]).join(',');
      return `${chosen} → ${expected}`;
    }
    return 'Missed';
  }

  function setActiveQuiz(quizId, updateHash = true) {
    const found = CATALOG_MAP.get(quizId) || CATALOG[0];
    if (!found) return;
    activeQuiz = found;
    QUESTION_MAP = new Map(activeQuiz.questions.map(q => [q.id, q]));
    SECTION_MAP = new Map(activeQuiz.sections.map(s => [s.id, s]));
    if (updateHash && window.location.hash !== `#${activeQuiz.id}`) {
      history.replaceState(null, '', `#${activeQuiz.id}`);
    }
    document.title = `${activeQuiz.badge} · Exam Practice Hub`;
  }

  function saveState() {
    if (!state || !activeQuiz) return;
    try {
      localStorage.setItem(storageKeyFor(activeQuiz.id), JSON.stringify(state));
    } catch (_) {}
  }

  function loadSavedState(quizObj) {
    try {
      const raw = localStorage.getItem(storageKeyFor(quizObj.id));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) return null;
      const qSet = new Set(quizObj.questions.map(q => q.id));
      const validIds = parsed.questionIds.filter(id => qSet.has(id));
      if (!validIds.length) return null;
      parsed.questionIds = validIds;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (!state || state.finished) return;
    const duration = activeQuiz.examDurationSec || (2 * 3600);

    timerInterval = setInterval(() => {
      if (!state || state.finished) {
        stopTimer();
        return;
      }
      state.elapsedSec = (state.elapsedSec || 0) + 1;
      if (state.mode === 'exam') {
        const remaining = Math.max(0, duration - state.elapsedSec);
        $('timer-display').textContent = formatClock(remaining);
        if (remaining === 0) finishSession(true);
      }
      if (state.elapsedSec % 5 === 0) saveState();
    }, 1000);
  }

  // ==================== VIEW SWITCHING ====================
  function showView(name) {
    $('landing-view').classList.toggle('hidden', name !== 'landing');
    $('workspace-view').classList.toggle('hidden', name !== 'workspace');
    $('results-view').classList.toggle('hidden', name !== 'results');
    if (name !== 'workspace') {
      $('navigator-sidebar').classList.remove('open');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== LANDING / QUIZ INDEX ====================
  function renderQuizIndexMenu() {
    const pillsEl = $('quiz-index-pills');
    const cardsEl = $('quiz-index-cards');
    const quickSwitch = $('quick-quiz-switch');

    pillsEl.innerHTML = '';
    cardsEl.innerHTML = '';
    quickSwitch.innerHTML = '';

    CATALOG.forEach(quiz => {
      const saved = loadSavedState(quiz);
      const isSelected = quiz.id === activeQuiz.id;
      const savedDone = saved
        ? (saved.mode === 'practice' ? Object.keys(saved.checked || {}).length : Object.keys(saved.selections || {}).length)
        : 0;

      // Top quick-menu pill
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `quiz-pill${isSelected ? ' active' : ''}`;
      pill.innerHTML = `<span>${escapeHtml(quiz.badge)}</span><span class="quiz-pill-cnt">${quiz.questions.length}</span>`;
      pill.addEventListener('click', () => {
        setActiveQuiz(quiz.id);
        renderLandingForActiveQuiz();
      });
      pillsEl.appendChild(pill);

      // Right-panel index card
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `quiz-card-btn${isSelected ? ' active' : ''}`;
      card.innerHTML = `
        <div>
          <span class="quiz-card-title">${escapeHtml(quiz.badge)}</span>
          <span class="quiz-card-sub">${quiz.sections.length} sections${savedDone > 0 ? ` · ${savedDone}/${saved.questionIds.length} saved` : ''}</span>
        </div>
        <span class="quiz-card-meta">${quiz.questions.length} Qs</span>
      `;
      card.addEventListener('click', () => {
        setActiveQuiz(quiz.id);
        renderLandingForActiveQuiz();
      });
      cardsEl.appendChild(card);

      // Workspace topbar quick switcher
      const opt = document.createElement('option');
      opt.value = quiz.id;
      opt.textContent = `${quiz.badge} (${quiz.questions.length})`;
      opt.selected = isSelected;
      quickSwitch.appendChild(opt);
    });
  }

  function renderLandingForActiveQuiz() {
    if (!activeQuiz) return;
    renderQuizIndexMenu();

    $('landing-badge').textContent = activeQuiz.badge;
    $('landing-title-main').textContent = activeQuiz.title;
    $('landing-tagline').textContent = activeQuiz.tagline;
    $('landing-desc').textContent = activeQuiz.description;
    $('spec-count').textContent = String(activeQuiz.questions.length);
    $('spec-sections').textContent = String(activeQuiz.sections.length);
    $('landing-watermark').textContent = String(activeQuiz.questions.length);
    $('landing-ribbon').textContent = activeQuiz.ribbon;
    $('exam-mode-hint').textContent = `${formatDurationShort(activeQuiz.examDurationSec || 7200)} simulation, graded on submit`;

    const select = $('section-select');
    const list = $('landing-section-list');
    select.innerHTML = `<option value="all">All ${activeQuiz.sections.length} Sections (${activeQuiz.questions.length} questions)</option>`;
    list.innerHTML = '';

    activeQuiz.sections.forEach((sec, idx) => {
      const count = activeQuiz.questions.filter(q => q.section === sec.id).length;
      const opt = document.createElement('option');
      opt.value = String(sec.id);
      opt.textContent = `${String(idx + 1).padStart(2, '0')}. ${sec.name} (${count})`;
      select.appendChild(opt);

      const li = document.createElement('li');
      li.innerHTML = `<span><span class="sec-idx">${String(idx + 1).padStart(2, '0')}</span>${escapeHtml(sec.name)}</span><span class="sec-cnt">${count}</span>`;
      list.appendChild(li);
    });

    refreshResumeButton();
  }

  function refreshResumeButton() {
    const saved = loadSavedState(activeQuiz);
    const btn = $('resume-btn');
    if (saved) {
      const answeredCount = saved.mode === 'practice'
        ? Object.keys(saved.checked || {}).length
        : Object.keys(saved.selections || {}).length;
      btn.textContent = `Resume ${saved.mode === 'practice' ? 'practice' : 'exam'} (${answeredCount}/${saved.questionIds.length})`;
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  }

  function createSession({ mode, questionIds, scopeLabel }) {
    state = {
      quizId: activeQuiz.id,
      mode,
      scopeLabel,
      questionIds,
      currentIndex: 0,
      selections: {},
      checked: {},
      flagged: {},
      elapsedSec: 0,
      finished: false
    };
    navFilter = 'all';
    saveState();
    openWorkspace();
  }

  // ==================== WORKSPACE ====================
  function openWorkspace() {
    const isPractice = state.mode === 'practice';
    const duration = activeQuiz.examDurationSec || 7200;

    $('topbar-brand-name').textContent = 'Quizzes';
    $('quick-quiz-switch').value = activeQuiz.id;
    $('mode-pill').textContent = isPractice ? 'PRACTICE · INSTANT FEEDBACK' : 'TIMED EXAM';
    $('timer-box').classList.toggle('hidden', isPractice);
    if (!isPractice) {
      $('timer-display').textContent = formatClock(Math.max(0, duration - (state.elapsedSec || 0)));
    }

    $('nav-filter-missed').classList.toggle('hidden', !isPractice);
    $('finish-top-btn').textContent = isPractice ? 'Summary' : 'Submit exam';
    $('finish-sidebar-btn').textContent = isPractice ? 'View score & breakdown' : 'Submit exam';

    $('nav-legend').innerHTML = isPractice
      ? `<span class="legend-item"><i class="dot dot-correct"></i>Correct</span>
         <span class="legend-item"><i class="dot dot-wrong"></i>Wrong</span>
         <span class="legend-item"><i class="dot dot-flagged"></i>Flagged</span>
         <span class="legend-item"><i class="dot dot-current"></i>Current</span>`
      : `<span class="legend-item"><i class="dot dot-answered"></i>Answered</span>
         <span class="legend-item"><i class="dot dot-flagged"></i>Flagged</span>
         <span class="legend-item"><i class="dot dot-current"></i>Current</span>`;

    $('shortcut-bar').innerHTML = isPractice
      ? `<span><kbd>1</kbd>–<kbd>6</kbd> Select</span>
         <span><kbd>Enter</kbd> Submit / Next</span>
         <span><kbd>←</kbd><kbd>→</kbd> Navigate</span>
         <span><kbd>F</kbd> Flag</span>`
      : `<span><kbd>1</kbd>–<kbd>6</kbd> Select</span>
         <span><kbd>←</kbd><kbd>→</kbd> Navigate</span>
         <span><kbd>F</kbd> Flag</span>`;

    document.querySelectorAll('.nav-filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.navFilter === navFilter);
    });

    showView('workspace');
    renderWorkspace();
    startTimer();
  }

  function renderWorkspace() {
    updateTopProgress();
    renderNavigator();
    renderCurrentQuestion();
  }

  function getStats() {
    const total = state.questionIds.length;
    let answered = 0;
    let checkedCount = 0;
    let correct = 0;
    let wrong = 0;
    let flaggedCount = 0;

    for (const qId of state.questionIds) {
      const q = QUESTION_MAP.get(qId);
      const sel = state.selections[qId];
      const hasAns = hasSelection(q, sel);
      const isChecked = state.mode === 'exam' ? Boolean(state.finished) : Boolean(state.checked[qId]);

      if (hasAns) answered++;
      if (state.flagged[qId]) flaggedCount++;

      if (state.mode === 'practice') {
        if (isChecked) {
          checkedCount++;
          if (isAnswerCorrect(q, sel)) correct++;
          else wrong++;
        }
      } else if (hasAns) {
        if (isAnswerCorrect(q, sel)) correct++;
        else wrong++;
      }
    }
    return { total, answered, checkedCount, correct, wrong, flaggedCount };
  }

  function updateTopProgress() {
    const stats = getStats();
    const isPractice = state.mode === 'practice';
    const done = isPractice ? stats.checkedCount : stats.answered;
    const pct = stats.total ? Math.round((done / stats.total) * 100) : 0;

    $('progress-text').textContent = isPractice
      ? `${stats.checkedCount} of ${stats.total} submitted`
      : `${stats.answered} of ${stats.total} answered`;

    if (isPractice) {
      const acc = stats.checkedCount ? Math.round((stats.correct / stats.checkedCount) * 100) : 0;
      $('live-score-text').textContent = stats.checkedCount
        ? `✓ ${stats.correct}  ·  ✗ ${stats.wrong}  (${acc}%)`
        : 'Ready';
    } else {
      $('live-score-text').textContent = `${pct}%`;
    }

    $('progress-fill').style.width = `${pct}%`;
    $('flagged-count').textContent = String(stats.flaggedCount);
  }

  function renderNavigator() {
    const grid = $('nav-grid');
    grid.innerHTML = '';
    const isPractice = state.mode === 'practice';

    state.questionIds.forEach((qId, idx) => {
      const q = QUESTION_MAP.get(qId);
      const sel = state.selections[qId];
      const hasAns = hasSelection(q, sel);
      const isChecked = isPractice && Boolean(state.checked[qId]);
      const isFlagged = Boolean(state.flagged[qId]);
      const isCorrect = isChecked && isAnswerCorrect(q, sel);
      const isWrong = isChecked && !isCorrect;

      if (navFilter === 'unanswered') {
        if (isPractice ? isChecked : hasAns) return;
      } else if (navFilter === 'missed') {
        if (!isWrong) return;
      } else if (navFilter === 'flagged') {
        if (!isFlagged) return;
      }

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'nav-tile';
      tile.textContent = String(idx + 1);
      tile.title = `Question ${idx + 1}: ${q.topic}`;

      if (isPractice) {
        if (isCorrect) tile.classList.add('correct');
        else if (isWrong) tile.classList.add('wrong');
        else if (hasAns) tile.classList.add('answered');
      } else if (hasAns) {
        tile.classList.add('answered');
      }

      if (isFlagged) tile.classList.add('flagged');
      if (idx === state.currentIndex) tile.classList.add('current');

      tile.addEventListener('click', () => {
        state.currentIndex = idx;
        saveState();
        renderWorkspace();
        $('navigator-sidebar').classList.remove('open');
      });

      grid.appendChild(tile);
    });

    if (!grid.children.length) {
      const empty = document.createElement('div');
      empty.style.gridColumn = '1 / -1';
      empty.style.fontSize = '0.8rem';
      empty.style.color = 'var(--ink-soft)';
      empty.style.textAlign = 'center';
      empty.style.padding = '16px 4px';
      empty.textContent = 'No questions match this filter.';
      grid.appendChild(empty);
    }
  }

  function renderCurrentQuestion() {
    const qId = state.questionIds[state.currentIndex];
    const q = QUESTION_MAP.get(qId);
    const sec = SECTION_MAP.get(q.section);
    const qType = getQuestionType(q);
    const isPractice = state.mode === 'practice';
    const sel = state.selections[qId];
    const isChecked = isPractice && Boolean(state.checked[qId]);
    const isFlagged = Boolean(state.flagged[qId]);

    const hideHint = Boolean(activeQuiz.hideSectionHint) && !isChecked;
    $('q-section-label').textContent = hideHint ? activeQuiz.badge : (sec ? sec.name : `Section ${q.section}`);
    $('q-topic-label').textContent = hideHint ? 'Mixed Practice' : q.topic;

    const typeBadge = $('q-type-badge');
    if (qType === 'multi') {
      typeBadge.textContent = `SELECT ALL THAT APPLY (${q.answers.length})`;
      typeBadge.classList.remove('hidden');
    } else if (qType === 'blank') {
      typeBadge.textContent = q.blanks.length > 1 ? `FILL IN ${q.blanks.length} BLANKS` : 'FILL IN THE BLANK';
      typeBadge.classList.remove('hidden');
    } else if (qType === 'match') {
      typeBadge.textContent = 'MATCH / ORDER';
      typeBadge.classList.remove('hidden');
    } else {
      typeBadge.classList.add('hidden');
    }

    $('q-counter').textContent = `Question ${state.currentIndex + 1} of ${state.questionIds.length}`;

    $('flag-btn').classList.toggle('flagged', isFlagged);
    $('flag-icon').textContent = isFlagged ? '★' : '☆';
    $('flag-text').textContent = isFlagged ? 'Flagged' : 'Flag for review';

    const statusPill = $('q-status-pill');
    if (isChecked) {
      const right = isAnswerCorrect(q, sel);
      statusPill.textContent = right ? '✓ Correct' : '✗ Incorrect';
      statusPill.className = `q-status-pill ${right ? 'ok' : 'err'}`;
    } else {
      statusPill.className = 'q-status-pill hidden';
    }

    $('q-stem').innerHTML = formatRichText(q.question);

    const area = $('answer-area');
    area.innerHTML = '';

    if (qType === 'single') {
      renderSingleOptions(area, q, sel, isChecked);
    } else if (qType === 'multi') {
      renderMultiOptions(area, q, sel, isChecked);
    } else if (qType === 'blank') {
      renderBlankInputs(area, q, sel, isChecked);
    } else if (qType === 'match') {
      renderMatchInputs(area, q, sel, isChecked);
    }

    // Feedback box
    const fb = $('feedback-box');
    if (isChecked) {
      const right = isAnswerCorrect(q, sel);
      fb.classList.remove('hidden', 'ok', 'err');
      fb.classList.add(right ? 'ok' : 'err');
      $('feedback-badge').textContent = right ? '✓ Correct! Nice work.' : '✗ Incorrect';
      $('feedback-correct-line').innerHTML = `<strong>Correct answer:</strong> ${formatRichText(formatCorrectSummary(q))}`;
      const expText = q.explanation && !q.explanation.startsWith('Correct answer:') && !q.explanation.startsWith('All correct answers:') && !q.explanation.startsWith('Accepted answer') && !q.explanation.startsWith('Correct mapping:')
        ? `<strong>Why:</strong> ${formatRichText(q.explanation)}`
        : (qType === 'blank' && q.blanks[0] && q.blanks[0].length > 1
          ? `<strong>Also accepted:</strong> ${escapeHtml(q.blanks[0].slice(1).join(', '))}`
          : '');
      $('feedback-explanation').innerHTML = expText;
      $('feedback-explanation').classList.toggle('hidden', !expText);
    } else {
      fb.classList.add('hidden');
    }

    $('prev-btn').disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === state.questionIds.length - 1;
    const submitBtn = $('submit-answer-btn');
    const nextBtn = $('next-btn');

    if (isPractice) {
      submitBtn.classList.toggle('hidden', isChecked);
      submitBtn.disabled = !hasSelection(q, sel);
      nextBtn.textContent = isLast ? 'View summary →' : 'Next question →';
      nextBtn.classList.toggle('primary-highlight', isChecked);
    } else {
      submitBtn.classList.add('hidden');
      nextBtn.textContent = isLast ? 'Review & submit →' : 'Next question →';
      nextBtn.classList.add('primary-highlight');
    }
  }

  function renderSingleOptions(container, q, sel, isChecked) {
    const list = document.createElement('div');
    list.className = 'options-list';
    list.setAttribute('role', 'radiogroup');

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';
      btn.disabled = isChecked;

      let rightBadge = `<span class="opt-keycap">${optIdx + 1}</span>`;
      if (isChecked) {
        if (optIdx === q.answer) {
          btn.classList.add('is-correct');
          rightBadge = `<span class="opt-state-tag">✓ Correct</span>`;
        } else if (optIdx === sel) {
          btn.classList.add('is-wrong');
          rightBadge = `<span class="opt-state-tag">✗ Your choice</span>`;
        } else {
          btn.classList.add('is-dimmed');
          rightBadge = '';
        }
      } else if (optIdx === sel) {
        btn.classList.add('selected');
      }

      btn.innerHTML = `
        <span class="opt-letter">${LETTERS[optIdx] || optIdx + 1}</span>
        <span class="opt-text">${formatRichText(optText)}</span>
        ${rightBadge}
      `;
      btn.addEventListener('click', () => selectSingleOption(optIdx));
      list.appendChild(btn);
    });
    container.appendChild(list);
  }

  function renderMultiOptions(container, q, sel, isChecked) {
    const chosenSet = new Set(Array.isArray(sel) ? sel : []);
    const correctSet = new Set(q.answers);
    const list = document.createElement('div');
    list.className = 'options-list';

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';
      btn.disabled = isChecked;

      const isPicked = chosenSet.has(optIdx);
      const isRightOpt = correctSet.has(optIdx);
      let rightBadge = `<span class="opt-keycap">${optIdx + 1}</span>`;
      let boxMark = isPicked ? '✓' : '';

      if (isChecked) {
        if (isPicked && isRightOpt) {
          btn.classList.add('is-correct');
          rightBadge = `<span class="opt-state-tag">✓ Correct</span>`;
          boxMark = '✓';
        } else if (!isPicked && isRightOpt) {
          btn.classList.add('is-missed');
          rightBadge = `<span class="opt-state-tag">Missed</span>`;
          boxMark = '!';
        } else if (isPicked && !isRightOpt) {
          btn.classList.add('is-wrong');
          rightBadge = `<span class="opt-state-tag">✗ Wrong</span>`;
          boxMark = '×';
        } else {
          btn.classList.add('is-dimmed');
          rightBadge = '';
          boxMark = '';
        }
      } else if (isPicked) {
        btn.classList.add('selected');
      }

      btn.innerHTML = `
        <span class="opt-letter multi-box">${boxMark}</span>
        <span class="opt-text">${formatRichText(optText)}</span>
        ${rightBadge}
      `;
      btn.addEventListener('click', () => toggleMultiOption(optIdx));
      list.appendChild(btn);
    });
    container.appendChild(list);
  }

  function renderBlankInputs(container, q, sel, isChecked) {
    const values = Array.isArray(sel) ? sel : q.blanks.map(() => '');
    const wrap = document.createElement('div');
    wrap.className = 'blank-list';

    q.blanks.forEach((acceptedList, idx) => {
      const row = document.createElement('div');
      row.className = 'blank-row';

      if (q.blanks.length > 1) {
        const lbl = document.createElement('label');
        lbl.className = 'blank-label';
        lbl.textContent = `Blank ${idx + 1}`;
        row.appendChild(lbl);
      }

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'blank-input';
      input.placeholder = q.blanks.length > 1 ? `Type answer for blank ${idx + 1}...` : 'Type your answer...';
      input.value = values[idx] || '';
      input.disabled = isChecked;
      input.autocomplete = 'off';

      if (isChecked) {
        const ok = acceptedList.some(acc => normalizeBlank(acc) === normalizeBlank(input.value));
        input.classList.add(ok ? 'is-correct' : 'is-wrong');
      }

      input.addEventListener('input', () => {
        const qId = state.questionIds[state.currentIndex];
        const cur = Array.isArray(state.selections[qId]) ? [...state.selections[qId]] : q.blanks.map(() => '');
        cur[idx] = input.value;
        state.selections[qId] = cur;
        saveState();
        updateTopProgress();
        if (state.mode === 'practice') {
          $('submit-answer-btn').disabled = !hasSelection(q, cur);
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && state.mode === 'practice' && !isChecked) {
          e.preventDefault();
          if (hasSelection(q, state.selections[q.id])) submitCurrentAnswer();
        }
      });

      row.appendChild(input);
      wrap.appendChild(row);
    });

    container.appendChild(wrap);
    if (!isChecked) {
      const firstInput = wrap.querySelector('input');
      if (firstInput) setTimeout(() => firstInput.focus(), 0);
    }
  }

  function renderMatchInputs(container, q, sel, isChecked) {
    const values = Array.isArray(sel) ? sel : q.items.map(() => -1);
    const wrap = document.createElement('div');
    wrap.className = 'match-list';

    q.items.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'match-row';
      const picked = typeof values[idx] === 'number' ? values[idx] : -1;

      if (isChecked) {
        row.classList.add(picked === item.answer ? 'is-correct' : 'is-wrong');
      }

      const promptDiv = document.createElement('div');
      promptDiv.className = 'match-prompt';
      promptDiv.innerHTML = formatRichText(item.prompt);

      const select = document.createElement('select');
      select.className = 'match-select';
      select.disabled = isChecked;

      const defOpt = document.createElement('option');
      defOpt.value = '-1';
      defOpt.textContent = 'Select match...';
      select.appendChild(defOpt);

      q.choices.forEach((choiceText, cIdx) => {
        const opt = document.createElement('option');
        opt.value = String(cIdx);
        opt.textContent = choiceText;
        if (picked === cIdx) opt.selected = true;
        select.appendChild(opt);
      });

      select.addEventListener('change', () => {
        const qId = state.questionIds[state.currentIndex];
        const cur = Array.isArray(state.selections[qId]) ? [...state.selections[qId]] : q.items.map(() => -1);
        cur[idx] = Number(select.value);
        state.selections[qId] = cur;
        saveState();
        updateTopProgress();
        renderNavigator();
        if (state.mode === 'practice') {
          $('submit-answer-btn').disabled = !hasSelection(q, cur);
        }
      });

      row.appendChild(promptDiv);
      row.appendChild(select);

      if (isChecked && picked !== item.answer) {
        const fix = document.createElement('div');
        fix.className = 'match-fix';
        fix.textContent = `✓ Correct: ${q.choices[item.answer]}`;
        row.appendChild(fix);
      }

      wrap.appendChild(row);
    });

    container.appendChild(wrap);
  }

  function selectSingleOption(optIdx) {
    const qId = state.questionIds[state.currentIndex];
    if (state.mode === 'practice' && state.checked[qId]) return;
    state.selections[qId] = optIdx;
    saveState();
    renderWorkspace();
  }

  function toggleMultiOption(optIdx) {
    const qId = state.questionIds[state.currentIndex];
    if (state.mode === 'practice' && state.checked[qId]) return;
    const cur = Array.isArray(state.selections[qId]) ? [...state.selections[qId]] : [];
    const pos = cur.indexOf(optIdx);
    if (pos >= 0) cur.splice(pos, 1);
    else cur.push(optIdx);
    state.selections[qId] = cur;
    saveState();
    renderWorkspace();
  }

  function submitCurrentAnswer() {
    if (state.mode !== 'practice') return;
    const qId = state.questionIds[state.currentIndex];
    const q = QUESTION_MAP.get(qId);
    if (!hasSelection(q, state.selections[qId]) || state.checked[qId]) return;
    state.checked[qId] = true;
    saveState();
    renderWorkspace();
  }

  function retryCurrentQuestion() {
    if (state.mode !== 'practice') return;
    const qId = state.questionIds[state.currentIndex];
    delete state.checked[qId];
    delete state.selections[qId];
    saveState();
    renderWorkspace();
  }

  function toggleFlag() {
    const qId = state.questionIds[state.currentIndex];
    if (state.flagged[qId]) delete state.flagged[qId];
    else state.flagged[qId] = true;
    saveState();
    renderWorkspace();
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      saveState();
      renderWorkspace();
    }
  }

  function goNext() {
    if (state.currentIndex < state.questionIds.length - 1) {
      state.currentIndex++;
      saveState();
      renderWorkspace();
    } else {
      handleFinishTrigger();
    }
  }

  // ==================== RESULTS & MODAL ====================
  function handleFinishTrigger() {
    if (state.mode === 'practice') {
      stopTimer();
      renderResults();
      showView('results');
    } else {
      openConfirmModal();
    }
  }

  function openConfirmModal() {
    const stats = getStats();
    const unanswered = stats.total - stats.answered;
    const duration = activeQuiz.examDurationSec || 7200;
    $('modal-body').textContent = unanswered > 0
      ? `You still have ${unanswered} unanswered question${unanswered === 1 ? '' : 's'}. Submitting now will lock in your answers and display results.`
      : 'All questions answered! Ready to submit and view your score breakdown?';

    $('modal-stats').innerHTML = `
      <div class="modal-stat"><strong>${stats.answered}/${stats.total}</strong><span>Answered</span></div>
      <div class="modal-stat"><strong>${stats.flaggedCount}</strong><span>Flagged</span></div>
      <div class="modal-stat"><strong>${formatClock(Math.max(0, duration - (state.elapsedSec || 0)))}</strong><span>Time left</span></div>
    `;
    $('confirm-modal').classList.remove('hidden');
  }

  function closeConfirmModal() {
    $('confirm-modal').classList.add('hidden');
  }

  function finishSession(forced = false) {
    closeConfirmModal();
    stopTimer();
    state.finished = true;
    saveState();
    renderResults(forced);
    showView('results');
  }

  function renderResults(timeExpired = false) {
    const isPractice = state.mode === 'practice';
    const total = state.questionIds.length;
    let correct = 0;
    let attempted = 0;
    const missedIds = [];

    for (const qId of state.questionIds) {
      const q = QUESTION_MAP.get(qId);
      const sel = state.selections[qId];
      const graded = isPractice ? Boolean(state.checked[qId]) : true;
      if (graded && (isPractice || hasSelection(q, sel))) {
        attempted++;
        if (isAnswerCorrect(q, sel)) correct++;
        else missedIds.push(qId);
      } else if (!isPractice) {
        missedIds.push(qId);
      }
    }

    const denom = isPractice ? (attempted || total) : total;
    const pct = denom ? Math.round((correct / denom) * 100) : 0;

    $('results-eyebrow').textContent = isPractice ? `${activeQuiz.badge} · PRACTICE` : (timeExpired ? 'TIME EXPIRED' : 'EXAM COMPLETE');
    $('results-headline').textContent = isPractice ? `${state.scopeLabel} · Diagnostic` : `${activeQuiz.badge} Results`;
    $('results-big-score').textContent = isPractice ? `${correct}/${attempted}` : `${correct}/${total}`;
    $('results-meta').textContent = isPractice
      ? `${pct}% accuracy on ${attempted} submitted (${total - attempted} remaining) · Time ${formatClock(state.elapsedSec || 0)}`
      : `${pct}% correct · ${correct}/${total} · Completed in ${formatClock(state.elapsedSec || 0)}`;

    $('breakdown-total').textContent = isPractice ? `${correct}/${attempted} checked` : `${correct}/${total}`;

    $('continue-btn').classList.toggle('hidden', !isPractice || attempted >= total);
    $('drill-missed-btn').classList.toggle('hidden', missedIds.length === 0);
    $('drill-missed-btn').textContent = `Practice missed (${missedIds.length})`;

    const breakdownEl = $('section-breakdown');
    breakdownEl.innerHTML = '';

    activeQuiz.sections.forEach((sec, idx) => {
      const secQIds = state.questionIds.filter(id => QUESTION_MAP.get(id).section === sec.id);
      if (secQIds.length === 0) return;

      let secCorrect = 0;
      let secGraded = 0;
      secQIds.forEach(id => {
        const q = QUESTION_MAP.get(id);
        const sel = state.selections[id];
        if (isPractice) {
          if (state.checked[id]) {
            secGraded++;
            if (isAnswerCorrect(q, sel)) secCorrect++;
          }
        } else {
          secGraded++;
          if (isAnswerCorrect(q, sel)) secCorrect++;
        }
      });

      const barPct = secQIds.length ? Math.round((secCorrect / secQIds.length) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'breakdown-row';
      row.innerHTML = `
        <span class="br-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="br-name">${escapeHtml(sec.name)}</span>
        <div class="br-bar-track"><div class="br-bar-fill" style="width:${barPct}%"></div></div>
        <span class="br-score">${secCorrect}/${isPractice ? secGraded : secQIds.length}</span>
        <button type="button" class="br-drill-btn">Drill section</button>
      `;
      row.querySelector('.br-drill-btn').addEventListener('click', () => {
        const ids = activeQuiz.questions.filter(q => q.section === sec.id).map(q => q.id);
        createSession({ mode: 'practice', questionIds: ids, scopeLabel: sec.name });
      });
      breakdownEl.appendChild(row);
    });

    renderReviewList();
  }

  function renderReviewList() {
    const isPractice = state.mode === 'practice';
    const listEl = $('review-list');
    listEl.innerHTML = '';

    const items = [];
    state.questionIds.forEach((qId, idx) => {
      const q = QUESTION_MAP.get(qId);
      const sel = state.selections[qId];
      const isChecked = isPractice ? Boolean(state.checked[qId]) : true;
      const isRight = isChecked && isAnswerCorrect(q, sel);
      const isFlagged = Boolean(state.flagged[qId]);

      if (reviewFilter === 'incorrect') {
        if (isPractice && (!isChecked || isRight)) return;
        if (!isPractice && isRight) return;
      } else if (reviewFilter === 'flagged') {
        if (!isFlagged) return;
      } else if (reviewFilter === 'all') {
        if (isPractice && !isChecked) return;
      }

      items.push({ q, idx, sel, isRight, isFlagged });
    });

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = reviewFilter === 'incorrect'
        ? 'No missed questions to review yet — nice job!'
        : reviewFilter === 'flagged'
          ? 'No flagged questions in this session.'
          : 'Submit at least one question to review answers here.';
      listEl.appendChild(empty);
      return;
    }

    items.forEach(({ q, idx, sel, isRight, isFlagged }) => {
      const card = document.createElement('div');
      card.className = 'review-card';
      const deltaText = formatDeltaBadge(q, sel, isRight);

      card.innerHTML = `
        <button type="button" class="review-card-head" aria-expanded="${!isRight}">
          <span class="review-icon ${isRight ? 'ok' : 'err'}">${isRight ? '✓' : '×'}</span>
          <div>
            <div class="review-qmeta">QUESTION ${idx + 1} · ${escapeHtml(q.topic)}${isFlagged ? ' · ★ FLAGGED' : ''}</div>
            <div class="review-qtext">${formatRichText(q.question)}</div>
          </div>
          <span class="review-delta ${isRight ? 'ok' : 'err'}">${escapeHtml(deltaText)}</span>
        </button>
        <div class="review-card-body ${isRight ? 'hidden' : ''}">
          ${(!isRight && hasSelection(q, sel)) ? `<div class="review-your-line"><strong>Your answer:</strong> ${formatRichText(formatUserSummary(q, sel))}</div>` : ''}
          <div class="review-answer-line"><strong>Correct answer:</strong> ${formatRichText(formatCorrectSummary(q))}</div>
          ${q.explanation ? `<p class="review-exp">${formatRichText(q.explanation)}</p>` : ''}
        </div>
      `;

      const head = card.querySelector('.review-card-head');
      const body = card.querySelector('.review-card-body');
      head.addEventListener('click', () => {
        const nowHidden = body.classList.toggle('hidden');
        head.setAttribute('aria-expanded', String(!nowHidden));
      });

      listEl.appendChild(card);
    });
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedMode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        $('start-btn').innerHTML = selectedMode === 'practice'
          ? 'Start practice <span aria-hidden="true">→</span>'
          : 'Begin timed exam <span aria-hidden="true">→</span>';
      });
    });

    $('start-btn').addEventListener('click', () => {
      const secVal = $('section-select').value;
      const shuffle = $('shuffle-toggle').checked;
      let pool = secVal === 'all'
        ? activeQuiz.questions.map(q => q.id)
        : activeQuiz.questions.filter(q => q.section === Number(secVal)).map(q => q.id);

      if (shuffle) pool = shuffleArray(pool);
      createSession({
        mode: selectedMode,
        questionIds: pool,
        scopeLabel: secVal === 'all' ? 'All Sections' : SECTION_MAP.get(Number(secVal)).name
      });
    });

    $('resume-btn').addEventListener('click', () => {
      const saved = loadSavedState(activeQuiz);
      if (!saved) return;
      state = saved;
      if (state.finished && state.mode === 'exam') {
        renderResults();
        showView('results');
      } else {
        openWorkspace();
      }
    });

    $('home-btn').addEventListener('click', () => {
      stopTimer();
      saveState();
      renderLandingForActiveQuiz();
      showView('landing');
    });

    $('quick-quiz-switch').addEventListener('change', (e) => {
      stopTimer();
      saveState();
      setActiveQuiz(e.target.value);
      const saved = loadSavedState(activeQuiz);
      if (saved && !(saved.finished && saved.mode === 'exam')) {
        state = saved;
        openWorkspace();
      } else {
        renderLandingForActiveQuiz();
        showView('landing');
      }
    });

    $('flag-btn').addEventListener('click', toggleFlag);
    $('prev-btn').addEventListener('click', goPrev);
    $('next-btn').addEventListener('click', goNext);
    $('submit-answer-btn').addEventListener('click', submitCurrentAnswer);
    $('retry-q-btn').addEventListener('click', retryCurrentQuestion);

    $('finish-top-btn').addEventListener('click', handleFinishTrigger);
    $('finish-sidebar-btn').addEventListener('click', handleFinishTrigger);

    $('toggle-nav-btn').addEventListener('click', () => $('navigator-sidebar').classList.add('open'));
    $('close-nav-btn').addEventListener('click', () => $('navigator-sidebar').classList.remove('open'));

    document.querySelectorAll('.nav-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        navFilter = btn.dataset.navFilter;
        document.querySelectorAll('.nav-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderNavigator();
      });
    });

    document.querySelectorAll('.review-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        reviewFilter = tab.dataset.reviewFilter;
        document.querySelectorAll('.review-tab').forEach(t => t.classList.toggle('active', t === tab));
        renderReviewList();
      });
    });

    $('continue-btn').addEventListener('click', () => {
      const firstUnchecked = state.questionIds.findIndex(id => !state.checked[id]);
      if (firstUnchecked >= 0) state.currentIndex = firstUnchecked;
      openWorkspace();
    });

    $('drill-missed-btn').addEventListener('click', () => {
      const isPractice = state.mode === 'practice';
      const missed = state.questionIds.filter(id => {
        const q = QUESTION_MAP.get(id);
        const sel = state.selections[id];
        if (isPractice) return state.checked[id] && !isAnswerCorrect(q, sel);
        return !isAnswerCorrect(q, sel);
      });
      if (missed.length) {
        createSession({ mode: 'practice', questionIds: missed, scopeLabel: 'Missed Questions Drill' });
      }
    });

    $('new-session-btn').addEventListener('click', () => {
      stopTimer();
      renderLandingForActiveQuiz();
      showView('landing');
    });

    $('modal-cancel-btn').addEventListener('click', closeConfirmModal);
    $('modal-confirm-btn').addEventListener('click', () => finishSession(false));
    $('confirm-modal').addEventListener('click', (e) => {
      if (e.target === $('confirm-modal')) closeConfirmModal();
    });

    document.addEventListener('keydown', (e) => {
      if ($('workspace-view').classList.contains('hidden')) return;
      if (!$('confirm-modal').classList.contains('hidden')) {
        if (e.key === 'Escape') closeConfirmModal();
        return;
      }
      if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;

      const qId = state.questionIds[state.currentIndex];
      const q = QUESTION_MAP.get(qId);
      const qType = getQuestionType(q);

      if ((qType === 'single' || qType === 'multi') && e.key >= '1' && e.key <= '8') {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) {
          e.preventDefault();
          if (qType === 'single') selectSingleOption(idx);
          else toggleMultiOption(idx);
        }
      } else if (e.key === 'Enter') {
        if (state.mode === 'practice') {
          e.preventDefault();
          if (!state.checked[qId] && hasSelection(q, state.selections[qId])) {
            submitCurrentAnswer();
          } else if (state.checked[qId]) {
            goNext();
          }
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFlag();
      }
    });
  }

  // Boot from hash if present (e.g., #astronomy or #networks)
  const hashId = (window.location.hash || '').replace(/^#/, '');
  setActiveQuiz(CATALOG_MAP.has(hashId) ? hashId : (CATALOG[0] ? CATALOG[0].id : ''), false);
  renderLandingForActiveQuiz();
  bindEvents();
})();
