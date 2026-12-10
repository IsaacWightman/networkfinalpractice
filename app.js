(() => {
  'use strict';

  const STORAGE_KEY = 'cn_final_practice_state_v2';
  const EXAM_DURATION_SEC = 2 * 3600 + 15 * 60; // 2h 15m
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  const SECTIONS = window.EXAM_SECTIONS || [];
  const ALL_QUESTIONS = window.EXAM_QUESTIONS || [];
  const QUESTION_MAP = new Map(ALL_QUESTIONS.map(q => [q.id, q]));
  const SECTION_MAP = new Map(SECTIONS.map(s => [s.id, s]));

  // Application state
  let state = null;
  let selectedMode = 'practice';
  let navFilter = 'all';
  let reviewFilter = 'incorrect';
  let timerInterval = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render inline `code` and **bold** cleanly without raw HTML injection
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

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function saveState() {
    if (!state) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) {
        return null;
      }
      // Verify all IDs exist
      const validIds = parsed.questionIds.filter(id => QUESTION_MAP.has(id));
      if (validIds.length === 0) return null;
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

    timerInterval = setInterval(() => {
      if (!state || state.finished) {
        stopTimer();
        return;
      }
      state.elapsedSec = (state.elapsedSec || 0) + 1;
      if (state.mode === 'exam') {
        const remaining = Math.max(0, EXAM_DURATION_SEC - state.elapsedSec);
        $('timer-display').textContent = formatClock(remaining);
        if (remaining === 0) {
          finishSession(true);
        }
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

  // ==================== LANDING SETUP ====================
  function initLanding() {
    $('spec-count').textContent = String(ALL_QUESTIONS.length);

    const select = $('section-select');
    const list = $('landing-section-list');
    select.innerHTML = `<option value="all">All ${SECTIONS.length} Sections (${ALL_QUESTIONS.length} questions)</option>`;
    list.innerHTML = '';

    SECTIONS.forEach((sec, idx) => {
      const count = ALL_QUESTIONS.filter(q => q.section === sec.id).length;
      const opt = document.createElement('option');
      opt.value = String(sec.id);
      opt.textContent = `${String(idx + 1).padStart(2, '0')}. ${sec.name} (${count})`;
      select.appendChild(opt);

      const li = document.createElement('li');
      li.innerHTML = `<span><span class="sec-idx">${String(idx + 1).padStart(2, '0')}</span>${escapeHtml(sec.name)}</span><span class="sec-cnt">${count}</span>`;
      list.appendChild(li);
    });

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedMode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        $('start-btn').innerHTML = selectedMode === 'practice'
          ? 'Start practice <span aria-hidden="true">→</span>'
          : 'Begin timed exam <span aria-hidden="true">→</span>';
      });
    });

    refreshResumeButton();

    $('start-btn').addEventListener('click', () => {
      const secVal = $('section-select').value;
      const shuffle = $('shuffle-toggle').checked;
      let pool = secVal === 'all'
        ? ALL_QUESTIONS.map(q => q.id)
        : ALL_QUESTIONS.filter(q => q.section === Number(secVal)).map(q => q.id);

      if (shuffle) pool = shuffleArray(pool);
      createSession({ mode: selectedMode, questionIds: pool, scopeLabel: secVal === 'all' ? 'All Sections' : SECTION_MAP.get(Number(secVal)).name });
    });

    $('resume-btn').addEventListener('click', () => {
      const saved = loadSavedState();
      if (!saved) return;
      state = saved;
      if (state.finished && state.mode === 'exam') {
        renderResults();
        showView('results');
      } else {
        openWorkspace();
      }
    });
  }

  function refreshResumeButton() {
    const saved = loadSavedState();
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
      mode,
      scopeLabel,
      questionIds,
      currentIndex: 0,
      selections: {},   // qId -> chosen option index
      checked: {},      // qId -> true (used in practice mode when submitted)
      flagged: {},      // qId -> true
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
    $('mode-pill').textContent = isPractice ? 'PRACTICE · INSTANT FEEDBACK' : 'TIMED EXAM';
    $('timer-box').classList.toggle('hidden', isPractice);
    if (!isPractice) {
      $('timer-display').textContent = formatClock(Math.max(0, EXAM_DURATION_SEC - (state.elapsedSec || 0)));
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
      ? `<span><kbd>1</kbd>–<kbd>5</kbd> Select</span>
         <span><kbd>Enter</kbd> Submit / Next</span>
         <span><kbd>←</kbd><kbd>→</kbd> Navigate</span>
         <span><kbd>F</kbd> Flag</span>`
      : `<span><kbd>1</kbd>–<kbd>5</kbd> Select answer</span>
         <span><kbd>←</kbd><kbd>→</kbd> Navigate</span>
         <span><kbd>F</kbd> Flag</span>`;

    // Reset nav filter buttons UI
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
      const isChecked = state.mode === 'exam' ? (state.finished || false) : Boolean(state.checked[qId]);

      if (sel !== undefined) answered++;
      if (state.flagged[qId]) flaggedCount++;

      if (state.mode === 'practice') {
        if (isChecked && sel !== undefined) {
          checkedCount++;
          if (sel === q.answer) correct++;
          else wrong++;
        }
      } else {
        if (sel !== undefined) {
          if (sel === q.answer) correct++;
          else wrong++;
        }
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
      const isChecked = isPractice && Boolean(state.checked[qId]);
      const isFlagged = Boolean(state.flagged[qId]);
      const isCorrect = isChecked && sel === q.answer;
      const isWrong = isChecked && sel !== undefined && sel !== q.answer;

      if (navFilter === 'unanswered') {
        if (isPractice ? isChecked : sel !== undefined) return;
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
        else if (sel !== undefined) tile.classList.add('answered');
      } else if (sel !== undefined) {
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
    const isPractice = state.mode === 'practice';
    const sel = state.selections[qId];
    const isChecked = isPractice && Boolean(state.checked[qId]);
    const isFlagged = Boolean(state.flagged[qId]);

    $('q-section-label').textContent = sec ? sec.name : `Section ${q.section}`;
    $('q-topic-label').textContent = q.topic;
    $('q-counter').textContent = `Question ${state.currentIndex + 1} of ${state.questionIds.length}`;

    // Flag button
    $('flag-btn').classList.toggle('flagged', isFlagged);
    $('flag-icon').textContent = isFlagged ? '★' : '☆';
    $('flag-text').textContent = isFlagged ? 'Flagged' : 'Flag for review';

    // Status pill
    const statusPill = $('q-status-pill');
    if (isChecked) {
      const right = sel === q.answer;
      statusPill.textContent = right ? '✓ Correct' : '✗ Incorrect';
      statusPill.className = `q-status-pill ${right ? 'ok' : 'err'}`;
    } else {
      statusPill.className = 'q-status-pill hidden';
    }

    // Question stem
    $('q-stem').innerHTML = formatRichText(q.question);

    // Options
    const optList = $('options-list');
    optList.innerHTML = '';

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
        <span class="opt-letter">${LETTERS[optIdx]}</span>
        <span class="opt-text">${formatRichText(optText)}</span>
        ${rightBadge}
      `;

      btn.addEventListener('click', () => selectOption(optIdx));
      optList.appendChild(btn);
    });

    // Instant feedback panel
    const fb = $('feedback-box');
    if (isChecked) {
      const right = sel === q.answer;
      fb.classList.remove('hidden', 'ok', 'err');
      fb.classList.add(right ? 'ok' : 'err');
      $('feedback-badge').textContent = right
        ? '✓ Correct! Nice work.'
        : `✗ Incorrect — you selected ${LETTERS[sel]}, correct answer is ${LETTERS[q.answer]}`;
      $('feedback-correct-line').innerHTML = `<strong>Correct answer (${LETTERS[q.answer]}):</strong> ${formatRichText(q.options[q.answer])}`;
      $('feedback-explanation').innerHTML = `<strong>Why:</strong> ${formatRichText(q.explanation)}`;
    } else {
      fb.classList.add('hidden');
    }

    // Bottom buttons
    $('prev-btn').disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === state.questionIds.length - 1;

    const submitBtn = $('submit-answer-btn');
    const nextBtn = $('next-btn');

    if (isPractice) {
      submitBtn.classList.toggle('hidden', isChecked);
      submitBtn.disabled = sel === undefined;
      nextBtn.textContent = isLast ? 'View summary →' : 'Next question →';
      nextBtn.classList.toggle('primary-highlight', isChecked);
    } else {
      submitBtn.classList.add('hidden');
      nextBtn.textContent = isLast ? 'Review & submit →' : 'Next question →';
      nextBtn.classList.add('primary-highlight');
    }
  }

  function selectOption(optIdx) {
    const qId = state.questionIds[state.currentIndex];
    if (state.mode === 'practice' && state.checked[qId]) return;
    state.selections[qId] = optIdx;
    saveState();
    renderWorkspace();
  }

  function submitCurrentAnswer() {
    if (state.mode !== 'practice') return;
    const qId = state.questionIds[state.currentIndex];
    if (state.selections[qId] === undefined || state.checked[qId]) return;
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
    $('modal-body').textContent = unanswered > 0
      ? `You still have ${unanswered} unanswered question${unanswered === 1 ? '' : 's'}. Submitting now will lock in your answers and display full explanations.`
      : 'All questions answered! Ready to submit and view your score breakdown and explanations?';

    $('modal-stats').innerHTML = `
      <div class="modal-stat"><strong>${stats.answered}/${stats.total}</strong><span>Answered</span></div>
      <div class="modal-stat"><strong>${stats.flaggedCount}</strong><span>Flagged</span></div>
      <div class="modal-stat"><strong>${formatClock(Math.max(0, EXAM_DURATION_SEC - (state.elapsedSec || 0)))}</strong><span>Time left</span></div>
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
      if (graded && sel !== undefined) {
        attempted++;
        if (sel === q.answer) correct++;
        else missedIds.push(qId);
      } else if (!isPractice) {
        missedIds.push(qId);
      }
    }

    const denom = isPractice ? (attempted || total) : total;
    const pct = denom ? Math.round((correct / denom) * 100) : 0;

    $('results-eyebrow').textContent = isPractice ? 'PRACTICE SUMMARY' : (timeExpired ? 'TIME EXPIRED' : 'EXAM COMPLETE');
    $('results-headline').textContent = isPractice
      ? `${state.scopeLabel} · Diagnostic`
      : 'Timed Exam Results';
    $('results-big-score').textContent = isPractice
      ? `${correct}/${attempted}`
      : `${correct}/${total}`;
    $('results-meta').textContent = isPractice
      ? `${pct}% accuracy on ${attempted} submitted (${total - attempted} remaining) · Time ${formatClock(state.elapsedSec || 0)}`
      : `${pct}% correct · ${correct}/${total} · Completed in ${formatClock(state.elapsedSec || 0)}`;

    $('breakdown-total').textContent = isPractice ? `${correct}/${attempted} checked` : `${correct}/${total}`;

    // Banner buttons
    $('continue-btn').classList.toggle('hidden', !isPractice || attempted >= total);
    $('drill-missed-btn').classList.toggle('hidden', missedIds.length === 0);
    $('drill-missed-btn').textContent = `Practice missed (${missedIds.length})`;

    // Section breakdown
    const breakdownEl = $('section-breakdown');
    breakdownEl.innerHTML = '';

    SECTIONS.forEach((sec, idx) => {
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
            if (sel === q.answer) secCorrect++;
          }
        } else {
          secGraded++;
          if (sel === q.answer) secCorrect++;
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
        const ids = ALL_QUESTIONS.filter(q => q.section === sec.id).map(q => q.id);
        createSession({ mode: 'practice', questionIds: ids, scopeLabel: sec.name });
      });
      breakdownEl.appendChild(row);
    });

    // Review list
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
      const isRight = isChecked && sel === q.answer;
      const isFlagged = Boolean(state.flagged[qId]);

      if (reviewFilter === 'incorrect') {
        if (isPractice && (!isChecked || isRight)) return;
        if (!isPractice && isRight) return;
      } else if (reviewFilter === 'flagged') {
        if (!isFlagged) return;
      } else if (reviewFilter === 'all') {
        if (isPractice && !isChecked) return;
      }

      items.push({ q, idx, sel, isChecked, isRight, isFlagged });
    });

    if (items.length === 0) {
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

      const chosenLabel = sel !== undefined ? LETTERS[sel] : '—';
      const rightLabel = LETTERS[q.answer];
      const deltaText = isRight ? 'Correct' : `${chosenLabel} → ${rightLabel}`;

      card.innerHTML = `
        <button type="button" class="review-card-head" aria-expanded="${!isRight}">
          <span class="review-icon ${isRight ? 'ok' : 'err'}">${isRight ? '✓' : '×'}</span>
          <div>
            <div class="review-qmeta">QUESTION ${idx + 1} · ${escapeHtml(q.topic)}${isFlagged ? ' · ★ FLAGGED' : ''}</div>
            <div class="review-qtext">${formatRichText(q.question)}</div>
          </div>
          <span class="review-delta ${isRight ? 'ok' : 'err'}">${deltaText}</span>
        </button>
        <div class="review-card-body ${isRight ? 'hidden' : ''}">
          ${(!isRight && sel !== undefined) ? `<div class="review-your-line"><strong>Your answer: ${chosenLabel}.</strong> ${formatRichText(q.options[sel])}</div>` : ''}
          <div class="review-answer-line"><strong>Correct answer: ${rightLabel}.</strong> ${formatRichText(q.options[q.answer])}</div>
          <p class="review-exp">${formatRichText(q.explanation)}</p>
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

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    $('home-btn').addEventListener('click', () => {
      stopTimer();
      saveState();
      refreshResumeButton();
      showView('landing');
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
      // Jump to first unchecked question
      const firstUnchecked = state.questionIds.findIndex(id => !state.checked[id]);
      if (firstUnchecked >= 0) state.currentIndex = firstUnchecked;
      openWorkspace();
    });

    $('drill-missed-btn').addEventListener('click', () => {
      const isPractice = state.mode === 'practice';
      const missed = state.questionIds.filter(id => {
        const q = QUESTION_MAP.get(id);
        const sel = state.selections[id];
        if (isPractice) return state.checked[id] && sel !== q.answer;
        return sel !== q.answer;
      });
      if (missed.length) {
        createSession({ mode: 'practice', questionIds: missed, scopeLabel: 'Missed Questions Drill' });
      }
    });

    $('new-session-btn').addEventListener('click', () => {
      stopTimer();
      refreshResumeButton();
      showView('landing');
    });

    $('modal-cancel-btn').addEventListener('click', closeConfirmModal);
    $('modal-confirm-btn').addEventListener('click', () => finishSession(false));
    $('confirm-modal').addEventListener('click', (e) => {
      if (e.target === $('confirm-modal')) closeConfirmModal();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ($('workspace-view').classList.contains('hidden')) return;
      if (!$('confirm-modal').classList.contains('hidden')) {
        if (e.key === 'Escape') closeConfirmModal();
        return;
      }
      if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;

      const qId = state.questionIds[state.currentIndex];
      const q = QUESTION_MAP.get(qId);

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) {
          e.preventDefault();
          selectOption(idx);
        }
      } else if (e.key === 'Enter') {
        if (state.mode === 'practice') {
          e.preventDefault();
          if (!state.checked[qId] && state.selections[qId] !== undefined) {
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

  initLanding();
  bindEvents();
})();
