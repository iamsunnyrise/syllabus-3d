/* Stone Age (Ancient History) — SSC CBT Bilingual Mock Test Engine
 * Zero build tools, zero inline handlers, zero unsafe innerHTML.
 * Works offline over file:// and inside Syllabus 3D iframe.
 */
(function () {
  'use strict';

  var META = window.MOCK_META || {};
  var ALL_QUESTIONS = Array.isArray(window.MOCK_QUESTIONS) ? window.MOCK_QUESTIONS : [];
  var KEYS = {
    attempt: META.storageKeyAttempt || 'stone_age_mock_v1',
    history: META.storageKeyHistory || 'stone_age_history_v1',
    theme: META.storageKeyTheme || 'ssc_mock_color_scheme',
    paletteHidden: META.storageKeyPaletteHidden || 'ssc_mock_palette_hidden'
  };

  var MARKING = {
    ssc: { label: '+2 / −0.5', pos: 2, neg: 0.5 },
    rrb: { label: '+1 / −0.25', pos: 1, neg: 0.25 },
    free: { label: '+1 / 0', pos: 1, neg: 0 }
  };

  var SUMMARY_TEXT = {
    en: 'Authentic TCS iON style bilingual mock covering Paleolithic, Mesolithic, Neolithic, Chalcolithic, Megalithic & Prehistoric Sites PYQs from SSC, RRB, Delhi Police (Part A: 59 Qs) and UPSC CDS/CAPF/CSE/CBI (Part B: 9 Qs).',
    hi: 'यह TCS iON शैली का द्विभाषी मॉक टेस्ट है जिसमें पुरापाषाण, मध्यपाषाण, नवपाषाण, ताम्रपाषाण, महापाषाण एवं प्रागैतिहासिक स्थलों के SSC, RRB, दिल्ली पुलिस (भाग A: 59 प्रश्न) तथा UPSC CDS/CAPF/CSE/CBI (भाग B: 9 प्रश्न) के PYQs शामिल हैं।'
  };

  var LETTERS = ['A', 'B', 'C', 'D'];
  var Q_MAP = {};
  for (var qi = 0; qi < ALL_QUESTIONS.length; qi++) {
    Q_MAP[ALL_QUESTIONS[qi].id] = ALL_QUESTIONS[qi];
  }

  /* -----------------------------------------------------------
   * SAFE DOM HELPERS (No innerHTML with dynamic/user content)
   * ----------------------------------------------------------- */
  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'className') node.className = v;
        else if (k === 'text') node.textContent = String(v);
        else if (k === 'checked') node.checked = Boolean(v);
        else if (k === 'disabled') node.disabled = Boolean(v);
        else if (k === 'hidden') node.hidden = Boolean(v);
        else if (k === 'value') node.value = String(v);
        else if (k.indexOf('data-') === 0 || k.indexOf('aria-') === 0) node.setAttribute(k, String(v));
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (var i = 0; i < children.length; i++) {
        var c = children[i];
        if (c === null || c === undefined || c === false) continue;
        node.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
      }
    }
    return node;
  }

  function svgEl(tag, attrs, children) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, String(attrs[k]));
      }
    }
    if (children) {
      for (var i = 0; i < children.length; i++) {
        if (children[i]) node.appendChild(children[i]);
      }
    }
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function announce(msg) {
    var box = $('sr-announcer');
    if (!box) return;
    box.textContent = '';
    setTimeout(function () { box.textContent = msg; }, 20);
  }

  /* -----------------------------------------------------------
   * STORAGE HELPERS
   * ----------------------------------------------------------- */
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* quota or private mode */ }
  }

  function removeKey(key) {
    try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }

  /* -----------------------------------------------------------
   * APP STATE
   * ----------------------------------------------------------- */
  var setupConfig = {
    mode: 'mock',
    topic: 'All'
  };

  var ui = {
    view: 'setup',
    fontScale: 1,
    paletteHidden: readJSON(KEYS.paletteHidden, false) === true,
    paletteFilter: 'all',
    solLang: 'bi',
    solFilter: 'all',
    solQuery: '',
    paused: false
  };

  var session = null;     // Active attempt object (persisted to localStorage)
  var lastResult = null;  // Computed result summary for Result Dashboard
  var tickTimer = null;

  /* -----------------------------------------------------------
   * THEME, FULLSCREEN & FONT SCALE
   * ----------------------------------------------------------- */
  function currentTheme() {
    var attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    if (theme === 'dark' || theme === 'light') {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
      if (persist) {
        try { localStorage.setItem(KEYS.theme, theme); } catch (e) { /* ignore */ }
      }
      var btns = document.querySelectorAll('.js-theme-toggle');
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      }
    }
  }

  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    announce('Switched to ' + next + ' theme');
  }

  function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    } catch (e) { /* ignore */ }
  }

  function setFontScale(delta, reset) {
    if (reset) ui.fontScale = 1;
    else ui.fontScale = Math.max(0.85, Math.min(1.3, Math.round((ui.fontScale + delta) * 100) / 100));
    document.documentElement.style.setProperty('--q-scale', String(ui.fontScale));
    announce('Font size ' + Math.round(ui.fontScale * 100) + '%');
  }

  /* -----------------------------------------------------------
   * FORMAT HELPERS
   * ----------------------------------------------------------- */
  function fmtTime(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return h > 0 ? pad(h) + ':' + pad(m) + ':' + pad(r) : pad(m) + ':' + pad(r);
  }

  function fmtScore(n) {
    var rounded = Math.round(n * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '');
  }

  function fmtDateTime(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      });
    } catch (e) {
      return iso || '';
    }
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function examGroupName(exam) {
    if (!exam) return 'Other';
    if (/CGL/i.test(exam)) return 'SSC CGL';
    if (/CHSL|Steno|Phase|JE/i.test(exam)) return 'SSC CHSL / Steno / JE';
    if (/MTS|GD/i.test(exam)) return 'SSC MTS / GD';
    if (/DP|Delhi Police/i.test(exam)) return 'Delhi Police';
    if (/RRB|NTPC/i.test(exam)) return 'RRB NTPC';
    if (/CDS|CAPF|CSE|CBI|UPSC/i.test(exam)) return 'UPSC (CDS/CAPF/CSE)';
    return exam;
  }

  function sectionLabel(secId, shortMode) {
    var list = META.sections || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === secId) return shortMode ? list[i].shortLabel : list[i].label;
    }
    return secId === 'part-a' ? 'Part A: SSC/RRB' : 'Part B: UPSC';
  }

  /* -----------------------------------------------------------
   * VIEW SWITCHING
   * ----------------------------------------------------------- */
  function showView(name) {
    ui.view = name;
    $('view-setup').hidden = name !== 'setup';
    $('view-exam').hidden = name !== 'exam';
    $('view-result').hidden = name !== 'result';
    if (name !== 'exam') stopTimer();
    window.scrollTo(0, 0);
  }

  /* -----------------------------------------------------------
   * QUESTION FILTERING FOR SETUP
   * ----------------------------------------------------------- */
  function getSetupFilteredQuestions() {
    var setVal = $('select-set').value;
    return ALL_QUESTIONS.filter(function (q) {
      if (setVal !== 'all' && q.section !== setVal) return false;
      if (setupConfig.topic !== 'All' && q.topic !== setupConfig.topic) return false;
      return true;
    });
  }

  function getUniqueTopics() {
    var seen = {};
    var out = ['All'];
    for (var i = 0; i < ALL_QUESTIONS.length; i++) {
      var t = ALL_QUESTIONS[i].topic;
      if (t && !seen[t]) {
        seen[t] = true;
        out.push(t);
      }
    }
    return out;
  }

  function renderSetupTopics() {
    var host = $('topic-chips');
    clearNode(host);
    var topics = getUniqueTopics();
    for (var i = 0; i < topics.length; i++) {
      var t = topics[i];
      var count = t === 'All'
        ? ALL_QUESTIONS.length
        : ALL_QUESTIONS.filter(function (q) { return q.topic === t; }).length;
      var btn = el('button', {
        type: 'button',
        className: 'chip' + (setupConfig.topic === t ? ' is-active' : ''),
        'data-topic': t,
        'aria-pressed': setupConfig.topic === t ? 'true' : 'false',
        text: (t === 'All' ? 'All Topics' : t) + ' (' + count + ')'
      });
      host.appendChild(btn);
    }
  }

  function updateSetupStats() {
    var list = getSetupFilteredQuestions();
    var marking = MARKING[$('select-marking').value] || MARKING.ssc;
    var dur = parseInt($('select-duration').value, 10);
    $('stat-qs').textContent = String(list.length);
    $('stat-marks').textContent = fmtScore(list.length * marking.pos);
    $('stat-duration').textContent = dur === 0 ? 'Untimed' : dur + 'm';
    $('stat-key').textContent = 'Official';
    var cta = $('btn-start');
    if (list.length === 0) {
      cta.disabled = true;
      cta.textContent = 'No Questions in Filter';
    } else {
      cta.disabled = false;
      cta.textContent = setupConfig.mode === 'practice'
        ? 'Start Practice Session →'
        : 'Start Mock Test →';
    }
  }

  function renderResumeBanner() {
    var saved = readJSON(KEYS.attempt, null);
    var banner = $('setup-resume-banner');
    if (saved && Array.isArray(saved.qIds) && saved.qIds.length > 0 && !saved.submitted) {
      var ansCount = 0;
      for (var i = 0; i < saved.qIds.length; i++) {
        var r = saved.responses && saved.responses[saved.qIds[i]];
        if (r && typeof r.selected === 'number') ansCount++;
      }
      var timeInfo = saved.durationSec > 0 ? fmtTime(saved.remainingSec) + ' left' : fmtTime(saved.elapsedSec) + ' elapsed';
      $('resume-meta').textContent = (saved.mode === 'practice' ? 'Practice' : 'Mock CBT') +
        ' • ' + ansCount + '/' + saved.qIds.length + ' answered • ' + timeInfo;
      banner.hidden = false;
    } else {
      banner.hidden = true;
    }
  }

  function renderHistoryTable() {
    var list = readJSON(KEYS.history, []);
    var card = $('history-card');
    var tbody = $('history-tbody');
    clearNode(tbody);
    if (!Array.isArray(list) || list.length === 0) {
      card.hidden = true;
      return;
    }
    card.hidden = false;
    for (var i = 0; i < list.length; i++) {
      var row = list[i];
      tbody.appendChild(el('tr', null, [
        el('td', { text: fmtDateTime(row.timestamp) }),
        el('td', { text: row.candidate || 'Candidate' }),
        el('td', { text: row.mode === 'practice' ? 'Practice' : 'Mock CBT' }),
        el('td', { text: row.setLabel || 'All' }),
        el('td', { className: 'tabular', text: fmtScore(row.score) + ' / ' + fmtScore(row.maxScore) }),
        el('td', { className: 'tabular', text: row.accuracy + '%' }),
        el('td', { className: 'tabular', text: fmtTime(row.timeTakenSec) })
      ]));
    }
  }

  /* -----------------------------------------------------------
   * SESSION CREATION & PERSISTENCE
   * ----------------------------------------------------------- */
  function createResponseEntry(visited) {
    return {
      selected: null,
      marked: false,
      visited: Boolean(visited),
      starred: false,
      eliminated: [],
      checked: false,
      timeSec: 0
    };
  }

  function startSession(opts) {
    var qs = opts.questions;
    if (!qs || qs.length === 0) return;
    var ordered = opts.shuffle ? shuffle(qs) : qs.slice();
    var qIds = ordered.map(function (q) { return q.id; });
    var responses = {};
    for (var i = 0; i < qIds.length; i++) {
      responses[qIds[i]] = createResponseEntry(i === 0);
    }
    session = {
      id: 'att_' + Date.now(),
      candidate: opts.candidate || 'Candidate',
      mode: opts.mode || 'mock',
      setLabel: opts.setLabel || 'All',
      markingKey: opts.markingKey || 'ssc',
      lang: opts.lang || 'bi',
      showTag: opts.showTag !== false,
      durationSec: opts.durationSec || 0,
      remainingSec: opts.durationSec || 0,
      elapsedSec: 0,
      qIds: qIds,
      currentIndex: 0,
      responses: responses,
      submitted: false,
      startedAt: new Date().toISOString()
    };
    ui.paused = false;
    ui.paletteFilter = 'all';
    saveSession();
    enterExamView();
  }

  function saveSession() {
    if (session && !session.submitted) {
      writeJSON(KEYS.attempt, session);
    }
  }

  function activeQuestion() {
    if (!session) return null;
    return Q_MAP[session.qIds[session.currentIndex]] || null;
  }

  function getResp(qId) {
    if (!session.responses[qId]) {
      session.responses[qId] = createResponseEntry(false);
    }
    return session.responses[qId];
  }

  function getStatus(r) {
    var hasAns = typeof r.selected === 'number';
    if (hasAns && r.marked) return 'answered-marked';
    if (hasAns) return 'answered';
    if (r.marked) return 'marked';
    if (r.visited) return 'not-answered';
    return 'not-visited';
  }

  function getSessionSections() {
    var order = [];
    var seen = {};
    for (var i = 0; i < session.qIds.length; i++) {
      var q = Q_MAP[session.qIds[i]];
      if (q && !seen[q.section]) {
        seen[q.section] = true;
        order.push(q.section);
      }
    }
    return order;
  }

  /* -----------------------------------------------------------
   * EXAM TIMER
   * ----------------------------------------------------------- */
  function stopTimer() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  function startTimer() {
    stopTimer();
    tickTimer = setInterval(function () {
      if (!session || session.submitted || ui.paused || ui.view !== 'exam') return;
      session.elapsedSec = (session.elapsedSec || 0) + 1;
      var q = activeQuestion();
      if (q) {
        var r = getResp(q.id);
        r.timeSec = (r.timeSec || 0) + 1;
        var sw = $('q-stopwatch');
        if (sw) sw.textContent = fmtTime(r.timeSec);
      }
      if (session.durationSec > 0) {
        session.remainingSec = Math.max(0, session.remainingSec - 1);
        updateTimerUI();
        if (session.remainingSec === 0) {
          stopTimer();
          announce('Time is up. Submitting your test automatically.');
          submitTest();
          return;
        }
      } else {
        updateTimerUI();
      }
      if (session.elapsedSec % 5 === 0) saveSession();
    }, 1000);
  }

  function updateTimerUI() {
    var box = $('exam-timer');
    if (!box || !session) return;
    box.classList.remove('is-warning', 'is-critical');
    if (session.durationSec > 0) {
      box.textContent = fmtTime(session.remainingSec);
      if (session.remainingSec <= 60) box.classList.add('is-critical');
      else if (session.remainingSec <= 300) box.classList.add('is-warning');
    } else {
      box.textContent = fmtTime(session.elapsedSec);
    }
  }

  /* -----------------------------------------------------------
   * EXAM VIEW RENDERING
   * ----------------------------------------------------------- */
  function enterExamView() {
    showView('exam');
    $('exam-title-text').textContent = META.title || 'Stone Age Mock Test';
    var badge = $('exam-mode-badge');
    badge.textContent = session.mode === 'practice' ? 'PRACTICE' : 'MOCK CBT';
    badge.classList.toggle('is-practice', session.mode === 'practice');
    $('palette-candidate').textContent = session.candidate || 'Candidate';
    applyPaletteHiddenUI();
    updatePauseUI();
    renderExamAll();
    updateTimerUI();
    startTimer();
  }

  function applyPaletteHiddenUI() {
    var ws = $('exam-main-grid');
    ws.classList.toggle('palette-hidden', ui.paletteHidden);
    var seam = $('seam-handle');
    var glyph = $('seam-glyph');
    var showPill = $('btn-show-palette-pill');
    if (ui.paletteHidden) {
      glyph.textContent = '‹';
      seam.setAttribute('aria-label', 'Show question palette');
      showPill.hidden = false;
    } else {
      glyph.textContent = '›';
      seam.setAttribute('aria-label', 'Hide question palette');
      showPill.hidden = true;
    }
  }

  function togglePaletteHidden() {
    ui.paletteHidden = !ui.paletteHidden;
    writeJSON(KEYS.paletteHidden, ui.paletteHidden);
    applyPaletteHiddenUI();
    announce(ui.paletteHidden ? 'Palette hidden, wide reading mode active' : 'Palette shown');
  }

  function updatePauseUI() {
    $('pause-overlay').hidden = !ui.paused;
    $('question-card').hidden = ui.paused;
    var btn = $('btn-pause');
    btn.lastElementChild.textContent = ui.paused ? 'Resume' : 'Pause';
    btn.setAttribute('aria-label', ui.paused ? 'Resume test' : 'Pause test');
  }

  function renderExamAll() {
    if (!session) return;
    renderSectionTabs();
    syncToolbarControls();
    renderQuestionCard();
    renderPalette();
    updateProgressBar();
  }

  function renderSectionTabs() {
    var host = $('section-tabs');
    clearNode(host);
    var secs = getSessionSections();
    var q = activeQuestion();
    for (var i = 0; i < secs.length; i++) {
      var sid = secs[i];
      var cnt = session.qIds.filter(function (id) { return Q_MAP[id].section === sid; }).length;
      var btn = el('button', {
        type: 'button',
        role: 'tab',
        'aria-selected': q && q.section === sid ? 'true' : 'false',
        className: 'sec-tab' + (q && q.section === sid ? ' is-active' : ''),
        'data-section': sid,
        text: sectionLabel(sid, true) + ' (' + cnt + ')'
      });
      host.appendChild(btn);
    }
  }

  function syncToolbarControls() {
    var langBtns = $('exam-lang-switch').querySelectorAll('button[data-lang]');
    for (var i = 0; i < langBtns.length; i++) {
      var isAct = langBtns[i].getAttribute('data-lang') === session.lang;
      langBtns[i].classList.toggle('is-active', isAct);
      langBtns[i].setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
    var tagBtn = $('btn-toggle-tag');
    tagBtn.textContent = session.showTag ? 'Tag: On' : 'Tag: Off';
    tagBtn.setAttribute('aria-pressed', session.showTag ? 'true' : 'false');
  }

  function updateProgressBar() {
    var answered = 0;
    for (var i = 0; i < session.qIds.length; i++) {
      var r = getResp(session.qIds[i]);
      if (typeof r.selected === 'number') answered++;
    }
    var pct = session.qIds.length ? Math.round((answered / session.qIds.length) * 100) : 0;
    $('exam-progress-fill').style.width = pct + '%';
  }

  function buildQuestionBody(q, lang) {
    var frag = document.createDocumentFragment();
    if (lang === 'en' || lang === 'bi') {
      frag.appendChild(el('p', { className: 'q-stem-en', text: q.qEn }));
    }
    if (lang === 'hi' || lang === 'bi') {
      frag.appendChild(el('p', {
        className: 'q-stem-hi' + (lang === 'hi' ? ' is-primary' : ''),
        text: q.qHi
      }));
    }

    // Structured statements (e.g., B3, B4, B7, B9)
    if (Array.isArray(q.statements) && q.statements.length > 0) {
      var ul = el('ul', { className: 'stmt-list' });
      for (var i = 0; i < q.statements.length; i++) {
        var st = q.statements[i];
        var li = el('li', { className: 'stmt-item' });
        if (lang === 'en' || lang === 'bi') li.appendChild(el('span', { className: 'stmt-en', text: st.en }));
        if (lang === 'hi' || lang === 'bi') li.appendChild(el('span', { className: 'stmt-hi', text: st.hi }));
        ul.appendChild(li);
      }
      frag.appendChild(ul);
    }

    // Genuine semantic responsive table (e.g., B5, B8)
    if (q.table && Array.isArray(q.table.rows)) {
      var theadTr = el('tr');
      var hCount = (q.table.headersEn || []).length;
      for (var h = 0; h < hCount; h++) {
        var th = el('th', { scope: 'col' });
        if (lang === 'en' || lang === 'bi') th.appendChild(el('span', { text: q.table.headersEn[h] }));
        if (lang === 'bi' && q.table.headersHi && q.table.headersHi[h] && q.table.headersHi[h] !== q.table.headersEn[h]) {
          th.appendChild(el('span', { className: 'q-cell-hi', text: q.table.headersHi[h] }));
        } else if (lang === 'hi' && q.table.headersHi) {
          th.appendChild(el('span', { className: 'hi', text: q.table.headersHi[h] }));
        }
        theadTr.appendChild(th);
      }
      var tbody = el('tbody');
      for (var ri = 0; ri < q.table.rows.length; ri++) {
        var row = q.table.rows[ri];
        var tr = el('tr');
        for (var ci = 0; ci < row.en.length; ci++) {
          var td = el('td');
          if (lang === 'en' || lang === 'bi') td.appendChild(el('span', { text: row.en[ci] }));
          if (lang === 'bi' && row.hi && row.hi[ci] && row.hi[ci] !== row.en[ci]) {
            td.appendChild(el('span', { className: 'q-cell-hi', text: row.hi[ci] }));
          } else if (lang === 'hi' && row.hi) {
            td.appendChild(el('span', { className: 'hi', text: row.hi[ci] }));
          }
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      frag.appendChild(el('div', { className: 'q-table-wrap' }, [
        el('table', { className: 'q-table' }, [
          el('thead', null, [theadTr]),
          tbody
        ])
      ]));
    }

    // Optional closing prompt below statements/table
    if (q.closingEn && (lang === 'en' || lang === 'bi')) {
      frag.appendChild(el('p', { className: 'q-stem-en', text: q.closingEn }));
    }
    if (q.closingHi && (lang === 'hi' || lang === 'bi')) {
      frag.appendChild(el('p', {
        className: 'q-stem-hi' + (lang === 'hi' ? ' is-primary' : ''),
        text: q.closingHi
      }));
    }
    return frag;
  }

  function renderQuestionCard() {
    var q = activeQuestion();
    if (!q) return;
    var r = getResp(q.id);
    if (!r.visited) {
      r.visited = true;
      saveSession();
    }
    var m = MARKING[session.markingKey] || MARKING.ssc;

    $('q-counter').textContent = 'Question ' + (session.currentIndex + 1) + ' of ' + session.qIds.length;
    $('q-ref').textContent = q.pdfLabel || ('Q.' + q.pdfNo);
    var examTag = $('q-exam-tag');
    examTag.textContent = q.examMeta || q.exam;
    examTag.hidden = !session.showTag;
    $('q-stopwatch').textContent = fmtTime(r.timeSec || 0);
    $('q-marks-pos').textContent = '+' + fmtScore(m.pos);
    $('q-marks-neg').textContent = m.neg > 0 ? '−' + fmtScore(m.neg) : '0';

    var bBtn = $('btn-bookmark');
    bBtn.setAttribute('aria-pressed', r.starred ? 'true' : 'false');
    bBtn.firstElementChild.textContent = r.starred ? '★' : '☆';

    var body = $('q-body');
    clearNode(body);
    body.appendChild(buildQuestionBody(q, session.lang));

    var listHost = $('q-options-list');
    clearNode(listHost);
    var eliminated = Array.isArray(r.eliminated) ? r.eliminated : [];
    var showCheck = session.mode === 'practice' && r.checked;

    for (var i = 0; i < 4; i++) {
      var isElim = eliminated.indexOf(i) !== -1;
      var isSel = r.selected === i;
      var lblClasses = 'option-label';
      if (showCheck) {
        if (i === q.answer) lblClasses += ' is-correct';
        else if (isSel && i !== q.answer) lblClasses += ' is-wrong';
      } else if (isSel) {
        lblClasses += ' is-selected';
      }

      var optId = 'opt_' + q.id + '_' + i;
      var radio = el('input', {
        type: 'radio',
        id: optId,
        name: 'opt_' + q.id,
        value: String(i),
        className: 'option-radio',
        checked: isSel
      });

      var textWrap = el('span', { className: 'option-text-wrap' });
      if (session.lang === 'en' || session.lang === 'bi') {
        textWrap.appendChild(el('span', { className: 'option-en', text: q.optionsEn[i] }));
      }
      if (session.lang === 'hi' || session.lang === 'bi') {
        textWrap.appendChild(el('span', { className: 'option-hi', text: q.optionsHi[i] }));
      }

      var label = el('label', { className: lblClasses, for: optId, 'data-opt-index': String(i) }, [
        radio,
        el('span', { className: 'option-key', text: LETTERS[i] }),
        textWrap
      ]);

      var elimBtn = el('button', {
        type: 'button',
        className: 'elim-btn',
        'data-elim-index': String(i),
        'aria-label': (isElim ? 'Restore option ' : 'Eliminate option ') + LETTERS[i],
        title: isElim ? 'Restore option' : 'Eliminate option (or right-click)',
        text: isElim ? '↺' : '×'
      });

      listHost.appendChild(el('div', {
        className: 'option-row' + (isElim ? ' is-eliminated' : '')
      }, [label, elimBtn]));
    }

    // Practice Mode check answer UI
    var pActions = $('practice-actions');
    var pFb = $('practice-feedback');
    if (session.mode === 'practice') {
      pActions.hidden = false;
      $('btn-check-answer').disabled = r.checked;
      $('btn-check-answer').textContent = r.checked ? 'Answer Checked' : 'Check Answer';
      if (r.checked) {
        pFb.hidden = false;
        pFb.className = 'practice-feedback ' + (r.selected === q.answer ? 'is-correct' : 'is-wrong');
        clearNode(pFb);
        var verdict = r.selected === null
          ? 'Not Attempted • Correct Answer: ' + LETTERS[q.answer]
          : (r.selected === q.answer
            ? 'Correct! (' + LETTERS[q.answer] + ')'
            : 'Incorrect • You chose ' + LETTERS[r.selected] + ', Correct: ' + LETTERS[q.answer]);
        pFb.appendChild(el('div', { className: 'fb-title', text: verdict }));
        if (session.lang === 'en' || session.lang === 'bi') {
          pFb.appendChild(el('p', { className: 'fb-exp-en', text: q.expEn }));
        }
        if (session.lang === 'hi' || session.lang === 'bi') {
          pFb.appendChild(el('p', { className: 'fb-exp-hi', text: q.expHi }));
        }
        pFb.appendChild(el('span', { className: 'sol-key-src', text: 'Source: ' + (q.keySource || 'Official Key') }));
      } else {
        pFb.hidden = true;
      }
    } else {
      pActions.hidden = true;
      pFb.hidden = true;
    }

    $('btn-prev').disabled = session.currentIndex === 0;
    $('btn-save-next').textContent = session.currentIndex === session.qIds.length - 1
      ? 'Save Response'
      : 'Save & Next →';
  }

  /* -----------------------------------------------------------
   * PALETTE RENDERING (Desktop + Mobile Mirror)
   * ----------------------------------------------------------- */
  function countStatuses() {
    var c = {
      answered: 0,
      'not-answered': 0,
      'not-visited': 0,
      marked: 0,
      'answered-marked': 0,
      starred: 0
    };
    for (var i = 0; i < session.qIds.length; i++) {
      var r = getResp(session.qIds[i]);
      c[getStatus(r)]++;
      if (r.starred) c.starred++;
    }
    return c;
  }

  function renderPalette() {
    if (!session) return;
    var counts = countStatuses();
    var countersHost = $('palette-counters');
    clearNode(countersHost);
    var items = [
      { key: 'answered', label: 'Answered', cls: 'shape-answered', val: counts.answered },
      { key: 'not-answered', label: 'Not Ans', cls: 'shape-not-answered', val: counts['not-answered'] },
      { key: 'not-visited', label: 'Not Visited', cls: 'shape-not-visited', val: counts['not-visited'] },
      { key: 'marked', label: 'Marked', cls: 'shape-marked', val: counts.marked },
      { key: 'answered-marked', label: 'Ans & Mark', cls: 'shape-answered-marked', val: counts['answered-marked'] },
      { key: 'starred', label: 'Starred', cls: 'shape-starred', val: counts.starred }
    ];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      countersHost.appendChild(el('button', {
        type: 'button',
        className: 'counter-btn' + (ui.paletteFilter === it.key ? ' is-active' : ''),
        'data-pfilter': it.key,
        'aria-pressed': ui.paletteFilter === it.key ? 'true' : 'false'
      }, [
        el('span', { className: 'shape ' + it.cls, text: it.val }),
        el('span', { text: it.label })
      ]));
    }

    var resetBar = $('palette-filter-reset');
    if (ui.paletteFilter !== 'all') {
      resetBar.hidden = false;
      $('palette-filter-label').textContent = 'Filter: ' + ui.paletteFilter.replace('-', ' ');
    } else {
      resetBar.hidden = true;
    }

    var gridWrap = $('palette-grid-wrap');
    clearNode(gridWrap);
    var secs = getSessionSections();
    for (var s = 0; s < secs.length; s++) {
      var sid = secs[s];
      var secDiv = el('div', null, [
        el('div', { className: 'palette-sec-label', text: sectionLabel(sid, true) })
      ]);
      var grid = el('div', { className: 'palette-grid' });
      for (var qi = 0; qi < session.qIds.length; qi++) {
        var q = Q_MAP[session.qIds[qi]];
        if (q.section !== sid) continue;
        var r = getResp(q.id);
        var status = getStatus(r);
        var dimmed = ui.paletteFilter !== 'all' && (
          ui.paletteFilter === 'starred' ? !r.starred : status !== ui.paletteFilter
        );
        var pBtn = el('button', {
          type: 'button',
          className: 'pal-btn' + (qi === session.currentIndex ? ' is-current' : '') + (dimmed ? ' is-dimmed' : ''),
          'data-jump': String(qi),
          'aria-label': 'Question ' + (qi + 1) + ', ' + status.replace('-', ' ') + (r.starred ? ', starred' : '')
        }, [
          el('span', { className: 'shape shape-' + status, text: qi + 1 }),
          r.starred ? el('span', { className: 'pal-star-dot', 'aria-hidden': 'true', text: '★' }) : null
        ]);
        grid.appendChild(pBtn);
      }
      secDiv.appendChild(grid);
      gridWrap.appendChild(secDiv);
    }

    // Mirror to mobile drawer if open
    var mobDialog = $('dialog-palette-mobile');
    if (mobDialog && mobDialog.open) {
      syncMobilePaletteHost();
    }
  }

  function syncMobilePaletteHost() {
    var host = $('mobile-palette-host');
    clearNode(host);
    var countersClone = $('palette-counters').cloneNode(true);
    var gridClone = $('palette-grid-wrap').cloneNode(true);
    var footClone = el('div', { className: 'palette-footer' }, [
      el('div', { className: 'palette-util-row' }, [
        el('button', { type: 'button', className: 'btn btn-ghost btn-sm', 'data-mob-action': 'paper', text: 'Paper View' }),
        el('button', { type: 'button', className: 'btn btn-ghost btn-sm', 'data-mob-action': 'shortcuts', text: 'Shortcuts' })
      ]),
      el('button', { type: 'button', className: 'btn btn-success btn-block', 'data-mob-action': 'submit', text: 'Submit Test' })
    ]);
    host.appendChild(countersClone);
    host.appendChild(gridClone);
    host.appendChild(footClone);
  }

  /* -----------------------------------------------------------
   * EXAM ACTIONS
   * ----------------------------------------------------------- */
  function jumpTo(index) {
    if (!session || index < 0 || index >= session.qIds.length) return;
    session.currentIndex = index;
    var q = activeQuestion();
    getResp(q.id).visited = true;
    saveSession();
    renderExamAll();
  }

  function selectOption(optIdx) {
    var q = activeQuestion();
    if (!q || ui.paused) return;
    var r = getResp(q.id);
    r.selected = optIdx;
    // Auto-restore if eliminated
    if (Array.isArray(r.eliminated)) {
      var pos = r.eliminated.indexOf(optIdx);
      if (pos !== -1) r.eliminated.splice(pos, 1);
    }
    saveSession();
    renderQuestionCard();
    renderPalette();
    updateProgressBar();
    announce('Selected option ' + LETTERS[optIdx]);
  }

  function toggleEliminate(optIdx) {
    var q = activeQuestion();
    if (!q || ui.paused) return;
    var r = getResp(q.id);
    if (!Array.isArray(r.eliminated)) r.eliminated = [];
    var pos = r.eliminated.indexOf(optIdx);
    if (pos === -1) {
      r.eliminated.push(optIdx);
      if (r.selected === optIdx) r.selected = null;
      announce('Eliminated option ' + LETTERS[optIdx]);
    } else {
      r.eliminated.splice(pos, 1);
      announce('Restored option ' + LETTERS[optIdx]);
    }
    saveSession();
    renderQuestionCard();
    renderPalette();
    updateProgressBar();
  }

  function clearResponse() {
    var q = activeQuestion();
    if (!q || ui.paused) return;
    var r = getResp(q.id);
    r.selected = null;
    r.marked = false;
    r.checked = false;
    saveSession();
    renderQuestionCard();
    renderPalette();
    updateProgressBar();
    announce('Response cleared');
  }

  function toggleBookmark() {
    var q = activeQuestion();
    if (!q || ui.paused) return;
    var r = getResp(q.id);
    r.starred = !r.starred;
    saveSession();
    renderQuestionCard();
    renderPalette();
    announce(r.starred ? 'Question starred' : 'Star removed');
  }

  function markAndNext() {
    var q = activeQuestion();
    if (!q || ui.paused) return;
    getResp(q.id).marked = true;
    saveSession();
    if (session.currentIndex < session.qIds.length - 1) jumpTo(session.currentIndex + 1);
    else renderExamAll();
    announce('Marked for review');
  }

  function saveAndNext() {
    if (!session || ui.paused) return;
    saveSession();
    if (session.currentIndex < session.qIds.length - 1) jumpTo(session.currentIndex + 1);
    else renderExamAll();
  }

  function checkPracticeAnswer() {
    var q = activeQuestion();
    if (!q || session.mode !== 'practice') return;
    var r = getResp(q.id);
    r.checked = true;
    saveSession();
    renderQuestionCard();
    announce(r.selected === q.answer ? 'Correct answer' : 'Incorrect. Correct option is ' + LETTERS[q.answer]);
  }

  /* -----------------------------------------------------------
   * MODALS (Native <dialog> — no role/aria-modal, reset returnValue)
   * ----------------------------------------------------------- */
  function openSubmitDialog() {
    if (!session) return;
    var tbody = $('submit-summary-tbody');
    clearNode(tbody);
    var secs = getSessionSections();
    var totals = { total: 0, ans: 0, notAns: 0, marked: 0, notVis: 0, unatt: 0 };

    for (var s = 0; s < secs.length; s++) {
      var sid = secs[s];
      var row = { total: 0, ans: 0, notAns: 0, marked: 0, notVis: 0, unatt: 0 };
      for (var i = 0; i < session.qIds.length; i++) {
        var q = Q_MAP[session.qIds[i]];
        if (q.section !== sid) continue;
        var st = getStatus(getResp(q.id));
        row.total++;
        if (st === 'answered' || st === 'answered-marked') row.ans++;
        else row.unatt++;
        if (st === 'not-answered') row.notAns++;
        if (st === 'marked' || st === 'answered-marked') row.marked++;
        if (st === 'not-visited') row.notVis++;
      }
      for (var k in totals) totals[k] += row[k];
      tbody.appendChild(el('tr', null, [
        el('td', { text: sectionLabel(sid, true) }),
        el('td', { className: 'tabular', text: row.total }),
        el('td', { className: 'tabular', text: row.ans }),
        el('td', { className: 'tabular', text: row.notAns }),
        el('td', { className: 'tabular', text: row.marked }),
        el('td', { className: 'tabular', text: row.notVis }),
        el('td', { className: 'tabular', text: row.unatt })
      ]));
    }

    if (secs.length > 1) {
      tbody.appendChild(el('tr', { className: 'total-row' }, [
        el('td', null, [el('strong', { text: 'Total' })]),
        el('td', { className: 'tabular' }, [el('strong', { text: totals.total })]),
        el('td', { className: 'tabular' }, [el('strong', { text: totals.ans })]),
        el('td', { className: 'tabular' }, [el('strong', { text: totals.notAns })]),
        el('td', { className: 'tabular' }, [el('strong', { text: totals.marked })]),
        el('td', { className: 'tabular' }, [el('strong', { text: totals.notVis })]),
        el('td', { className: 'tabular' }, [el('strong', { text: totals.unatt })])
      ]));
    }

    $('submit-warning').textContent = totals.unatt > 0
      ? 'You still have ' + totals.unatt + ' unattempted question(s). Note: Answered & Marked questions are evaluated per SSC rules.'
      : 'All questions have been answered! Click Submit Final Test to view your detailed report.';

    $('dialog-submit').showModal();
  }

  function openPaperDialog() {
    if (!session) return;
    var body = $('paper-view-body');
    clearNode(body);
    for (var i = 0; i < session.qIds.length; i++) {
      var q = Q_MAP[session.qIds[i]];
      var r = getResp(q.id);
      var status = getStatus(r);
      var item = el('div', { className: 'paper-item' }, [
        el('div', { className: 'paper-item-head' }, [
          el('strong', { text: 'Q.' + (i + 1) + ' (' + (q.pdfLabel || 'PDF ' + q.pdfNo) + ') • ' + sectionLabel(q.section, true) }),
          el('button', {
            type: 'button',
            className: 'btn btn-ghost btn-xs',
            'data-paper-jump': String(i),
            text: 'Jump →'
          })
        ]),
        el('div', { className: 'q-stem-en', text: q.qEn }),
        session.lang !== 'en' ? el('div', { className: 'q-stem-hi', text: q.qHi }) : null,
        el('div', { className: 'muted-text', text: 'Status: ' + status.replace('-', ' ') + (typeof r.selected === 'number' ? ' • Selected: ' + LETTERS[r.selected] : '') })
      ]);
      body.appendChild(item);
    }
    $('dialog-paper').showModal();
  }

  /* -----------------------------------------------------------
   * SCORING & RESULT DASHBOARD
   * ----------------------------------------------------------- */
  function computeResult(att) {
    var m = MARKING[att.markingKey] || MARKING.ssc;
    var total = att.qIds.length;
    var correct = 0, wrong = 0, skip = 0, marked = 0, starred = 0;
    var secStats = {};
    var topicStats = {};
    var examStats = {};
    var wrongIds = [];

    for (var i = 0; i < att.qIds.length; i++) {
      var q = Q_MAP[att.qIds[i]];
      var r = att.responses[q.id] || createResponseEntry(false);
      if (r.marked) marked++;
      if (r.starred) starred++;

      if (!secStats[q.section]) secStats[q.section] = { id: q.section, total: 0, correct: 0, wrong: 0, skip: 0, score: 0 };
      if (!topicStats[q.topic]) topicStats[q.topic] = { name: q.topic, total: 0, correct: 0, wrong: 0, skip: 0 };
      var eg = examGroupName(q.exam);
      if (!examStats[eg]) examStats[eg] = { name: eg, total: 0, correct: 0, wrong: 0, skip: 0 };

      secStats[q.section].total++;
      topicStats[q.topic].total++;
      examStats[eg].total++;

      if (typeof r.selected !== 'number') {
        skip++;
        secStats[q.section].skip++;
        topicStats[q.topic].skip++;
        examStats[eg].skip++;
        wrongIds.push(q.id);
      } else if (r.selected === q.answer) {
        correct++;
        secStats[q.section].correct++;
        secStats[q.section].score += m.pos;
        topicStats[q.topic].correct++;
        examStats[eg].correct++;
      } else {
        wrong++;
        secStats[q.section].wrong++;
        secStats[q.section].score -= m.neg;
        topicStats[q.topic].wrong++;
        examStats[eg].wrong++;
        wrongIds.push(q.id);
      }
    }

    var score = correct * m.pos - wrong * m.neg;
    var maxScore = total * m.pos;
    var attempted = correct + wrong;
    var accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    var avgSec = total > 0 ? Math.round((att.elapsedSec || 0) / total) : 0;

    return {
      attempt: att,
      marking: m,
      total: total,
      correct: correct,
      wrong: wrong,
      skip: skip,
      marked: marked,
      starred: starred,
      score: score,
      maxScore: maxScore,
      accuracy: accuracy,
      avgSec: avgSec,
      secStats: secStats,
      topicStats: topicStats,
      examStats: examStats,
      wrongIds: wrongIds
    };
  }

  function submitTest() {
    if (!session) return;
    stopTimer();
    session.submitted = true;
    session.submittedAt = new Date().toISOString();
    removeKey(KEYS.attempt);

    var res = computeResult(session);
    lastResult = res;

    // Persist in Recent Attempts history
    var hist = readJSON(KEYS.history, []);
    if (!Array.isArray(hist)) hist = [];
    hist.unshift({
      id: session.id,
      timestamp: session.submittedAt,
      candidate: session.candidate,
      mode: session.mode,
      setLabel: session.setLabel,
      score: res.score,
      maxScore: res.maxScore,
      accuracy: res.accuracy,
      timeTakenSec: session.elapsedSec || 0
    });
    if (hist.length > 25) hist = hist.slice(0, 25);
    writeJSON(KEYS.history, hist);

    ui.solFilter = 'all';
    ui.solQuery = '';
    ui.solLang = session.lang || 'bi';
    renderResultDashboard(res);
    showView('result');
  }

  function renderResultDashboard(res) {
    $('result-subtitle').textContent = (META.title || 'Stone Age') + ' • ' + res.attempt.candidate + ' • ' + fmtDateTime(res.attempt.submittedAt);
    $('btn-retry-wrong').disabled = res.wrongIds.length === 0;
    $('btn-retry-wrong').textContent = res.wrongIds.length > 0 ? 'Retry Wrong (' + res.wrongIds.length + ')' : 'All Correct!';

    // Smart Insights
    var topicsArr = Object.keys(res.topicStats).map(function (k) {
      var t = res.topicStats[k];
      var pct = t.total ? Math.round((t.correct / t.total) * 100) : 0;
      return { name: t.name, pct: pct, correct: t.correct, total: t.total };
    }).sort(function (a, b) { return b.pct - a.pct; });

    var strongest = topicsArr[0];
    var weakest = topicsArr[topicsArr.length - 1];
    var insHost = $('smart-insights');
    clearNode(insHost);
    insHost.appendChild(el('div', { className: 'insight-pill' }, [
      el('span', { className: 'insight-label', text: 'Strongest Topic' }),
      el('span', { className: 'insight-value', text: strongest ? strongest.name + ' (' + strongest.correct + '/' + strongest.total + ' • ' + strongest.pct + '%)' : '—' })
    ]));
    insHost.appendChild(el('div', { className: 'insight-pill' }, [
      el('span', { className: 'insight-label', text: 'Needs Revision' }),
      el('span', { className: 'insight-value', text: weakest ? weakest.name + ' (' + weakest.correct + '/' + weakest.total + ' • ' + weakest.pct + '%)' : '—' })
    ]));
    insHost.appendChild(el('div', { className: 'insight-pill' }, [
      el('span', { className: 'insight-label', text: 'Average Speed' }),
      el('span', { className: 'insight-value tabular', text: res.avgSec + 's / question • Total ' + fmtTime(res.attempt.elapsedSec) })
    ]));

    // 5 KPI Cards
    var kpiHost = $('kpi-grid');
    clearNode(kpiHost);
    var pctScore = res.maxScore > 0 ? Math.round((res.score / res.maxScore) * 100) : 0;
    var kpis = [
      { label: 'Score', val: fmtScore(res.score), sub: 'of ' + fmtScore(res.maxScore) + ' (' + pctScore + '%)', cls: 'is-score' },
      { label: 'Accuracy', val: res.accuracy + '%', sub: (res.correct + res.wrong) + ' attempted', cls: '' },
      { label: 'Correct', val: res.correct, sub: '+' + fmtScore(res.correct * res.marking.pos) + ' marks', cls: 'is-correct' },
      { label: 'Incorrect', val: res.wrong, sub: res.marking.neg > 0 ? '−' + fmtScore(res.wrong * res.marking.neg) + ' marks' : 'No negative', cls: 'is-wrong' },
      { label: 'Unattempted', val: res.skip, sub: 'of ' + res.total + ' Qs', cls: '' }
    ];
    for (var i = 0; i < kpis.length; i++) {
      kpiHost.appendChild(el('div', { className: 'kpi-card ' + kpis[i].cls }, [
        el('span', { className: 'kpi-label', text: kpis[i].label }),
        el('strong', { className: 'kpi-value tabular', text: kpis[i].val }),
        el('span', { className: 'kpi-sub tabular', text: kpis[i].sub })
      ]));
    }
    var secKpi = $('kpi-secondary');
    clearNode(secKpi);
    secKpi.appendChild(el('span', { text: 'Marking: ' + res.marking.label }));
    secKpi.appendChild(el('span', { text: 'Marked for Review: ' + res.marked }));
    secKpi.appendChild(el('span', { text: '★ Starred: ' + res.starred }));

    // 1. Pure Inline SVG Donut Chart
    renderDonutChart(res);

    // 2. Section-wise 7-col Table
    var sTbody = $('section-table-tbody');
    clearNode(sTbody);
    var secKeys = Object.keys(res.secStats);
    for (var si = 0; si < secKeys.length; si++) {
      var st = res.secStats[secKeys[si]];
      var sAtt = st.correct + st.wrong;
      var sAcc = sAtt > 0 ? Math.round((st.correct / sAtt) * 100) + '%' : '—';
      sTbody.appendChild(el('tr', null, [
        el('td', { text: sectionLabel(st.id, true) }),
        el('td', { className: 'tabular', text: st.total }),
        el('td', { className: 'tabular', text: sAcc }),
        el('td', { className: 'tabular', text: st.correct }),
        el('td', { className: 'tabular', text: st.wrong }),
        el('td', { className: 'tabular', text: st.skip }),
        el('td', { className: 'tabular', text: fmtScore(st.score) })
      ]));
    }

    // 3. Topic-wise Bars
    renderStackedBars($('topic-bars'), res.topicStats);
    // 4. Exam-wise Bars
    renderStackedBars($('exam-bars'), res.examStats);

    // Solutions toolbar
    syncSolLangControls();
    $('sol-search-input').value = '';
    renderSolFilterChips(res);
    renderSolutionsList(res);
  }

  function renderDonutChart(res) {
    var wrap = $('chart-donut-wrap');
    clearNode(wrap);
    var r = 56;
    var c = 2 * Math.PI * r;
    var total = Math.max(1, res.total);
    var parts = [
      { label: 'Correct', val: res.correct, color: '#16a34a' },
      { label: 'Incorrect', val: res.wrong, color: '#dc2626' },
      { label: 'Unattempted', val: res.skip, color: '#94a3b8' }
    ];

    var svg = svgEl('svg', {
      viewBox: '0 0 160 160',
      width: 156,
      height: 156,
      role: 'img',
      'aria-label': 'Attempt breakdown chart: ' + res.correct + ' correct, ' + res.wrong + ' incorrect, ' + res.skip + ' unattempted'
    }, [
      svgEl('title', null, [document.createTextNode('Attempt Breakdown Donut Chart')]),
      svgEl('circle', { cx: 80, cy: 80, r: r, fill: 'none', stroke: 'var(--surface-3)', 'stroke-width': 20 })
    ]);

    var offset = 0;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].val <= 0) continue;
      var frac = parts[i].val / total;
      var len = frac * c;
      svg.appendChild(svgEl('circle', {
        cx: 80, cy: 80, r: r, fill: 'none',
        stroke: parts[i].color, 'stroke-width': 20,
        'stroke-dasharray': len + ' ' + c,
        'stroke-dashoffset': -offset,
        transform: 'rotate(-90 80 80)'
      }));
      offset += len;
    }

    var centerText = svgEl('text', {
      x: 80, y: 78, 'text-anchor': 'middle',
      fill: 'var(--text)', 'font-size': 22, 'font-weight': 800
    });
    centerText.textContent = res.accuracy + '%';
    var subText = svgEl('text', {
      x: 80, y: 97, 'text-anchor': 'middle',
      fill: 'var(--muted)', 'font-size': 11, 'font-weight': 600
    });
    subText.textContent = 'Accuracy';
    svg.appendChild(centerText);
    svg.appendChild(subText);

    var legend = el('div', { className: 'donut-legend' });
    for (var j = 0; j < parts.length; j++) {
      var pct = Math.round((parts[j].val / total) * 100);
      legend.appendChild(el('div', { className: 'legend-row' }, [
        el('span', { className: 'legend-swatch', style: 'background:' + parts[j].color }),
        el('span', { text: parts[j].label + ': ' + parts[j].val + ' (' + pct + '%)' })
      ]));
    }
    wrap.appendChild(svg);
    wrap.appendChild(legend);
  }

  function renderStackedBars(host, map) {
    clearNode(host);
    var keys = Object.keys(map);
    keys.sort(function (a, b) { return map[b].total - map[a].total; });
    for (var i = 0; i < keys.length; i++) {
      var item = map[keys[i]];
      var t = Math.max(1, item.total);
      var cPct = (item.correct / t) * 100;
      var wPct = (item.wrong / t) * 100;
      var sPct = (item.skip / t) * 100;
      host.appendChild(el('div', { className: 'bar-item' }, [
        el('div', { className: 'bar-head' }, [
          el('span', { className: 'bar-name', text: item.name }),
          el('span', { className: 'bar-meta', text: item.correct + 'R / ' + item.wrong + 'W / ' + item.skip + 'S' })
        ]),
        el('div', { className: 'bar-track', 'aria-label': item.name + ' performance' }, [
          cPct > 0 ? el('div', { className: 'bar-seg-correct', style: 'width:' + cPct + '%' }) : null,
          wPct > 0 ? el('div', { className: 'bar-seg-wrong', style: 'width:' + wPct + '%' }) : null,
          sPct > 0 ? el('div', { className: 'bar-seg-skip', style: 'width:' + sPct + '%' }) : null
        ])
      ]));
    }
  }

  function syncSolLangControls() {
    var btns = $('sol-lang-switch').querySelectorAll('button[data-sol-lang]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-sol-lang') === ui.solLang;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function renderSolFilterChips(res) {
    var host = $('sol-filter-chips');
    clearNode(host);
    var chips = [
      { id: 'all', label: 'All (' + res.total + ')' },
      { id: 'correct', label: 'Correct (' + res.correct + ')' },
      { id: 'wrong', label: 'Incorrect (' + res.wrong + ')' },
      { id: 'skip', label: 'Unattempted (' + res.skip + ')' },
      { id: 'marked', label: 'Marked (' + res.marked + ')' },
      { id: 'starred', label: '★ Starred (' + res.starred + ')' }
    ];
    var secKeys = Object.keys(res.secStats);
    if (secKeys.length > 1) {
      for (var s = 0; s < secKeys.length; s++) {
        var sid = secKeys[s];
        chips.push({ id: 'sec:' + sid, label: sectionLabel(sid, true) + ' (' + res.secStats[sid].total + ')' });
      }
    }
    for (var i = 0; i < chips.length; i++) {
      var ch = chips[i];
      host.appendChild(el('button', {
        type: 'button',
        className: 'chip' + (ui.solFilter === ch.id ? ' is-active' : ''),
        'data-sol-filter': ch.id,
        'aria-pressed': ui.solFilter === ch.id ? 'true' : 'false',
        text: ch.label
      }));
    }
  }

  function renderSolutionsList(res) {
    var host = $('sol-list');
    clearNode(host);
    var att = res.attempt;
    var query = (ui.solQuery || '').trim().toLowerCase();
    var shown = 0;

    for (var i = 0; i < att.qIds.length; i++) {
      var q = Q_MAP[att.qIds[i]];
      var r = att.responses[q.id] || createResponseEntry(false);
      var outcome = typeof r.selected !== 'number' ? 'skip' : (r.selected === q.answer ? 'correct' : 'wrong');

      if (ui.solFilter === 'correct' && outcome !== 'correct') continue;
      if (ui.solFilter === 'wrong' && outcome !== 'wrong') continue;
      if (ui.solFilter === 'skip' && outcome !== 'skip') continue;
      if (ui.solFilter === 'marked' && !r.marked) continue;
      if (ui.solFilter === 'starred' && !r.starred) continue;
      if (ui.solFilter.indexOf('sec:') === 0 && q.section !== ui.solFilter.slice(4)) continue;

      if (query) {
        var hay = [
          q.qEn, q.qHi, q.expEn, q.expHi, q.exam, q.examMeta, q.topic,
          q.optionsEn.join(' '), q.optionsHi.join(' ')
        ].join(' ').toLowerCase();
        if (hay.indexOf(query) === -1) continue;
      }

      shown++;
      var statusText = outcome === 'correct'
        ? 'Correct (+' + fmtScore(res.marking.pos) + ')'
        : (outcome === 'wrong'
          ? 'Incorrect (' + (res.marking.neg > 0 ? '−' + fmtScore(res.marking.neg) : '0') + ')'
          : 'Unattempted (0)');

      var head = el('div', { className: 'sol-card-head' }, [
        el('div', { className: 'q-meta-left' }, [
          el('strong', { text: 'Q.' + (i + 1) }),
          el('span', { className: 'q-badge', text: q.pdfLabel || ('PDF ' + q.pdfNo) }),
          el('span', { className: 'q-badge q-exam', text: q.examMeta || q.exam }),
          el('span', { className: 'q-badge', text: q.topic })
        ]),
        el('div', { className: 'q-meta-right' }, [
          el('span', { className: 'q-stopwatch tabular', text: fmtTime(r.timeSec || 0) }),
          el('span', { className: 'sol-status is-' + outcome, text: statusText }),
          r.starred ? el('span', { className: 'q-badge', text: '★ Starred' }) : null
        ])
      ]);

      var bodyWrap = el('div', { className: 'q-body' });
      bodyWrap.appendChild(buildQuestionBody(q, ui.solLang));

      var optsWrap = el('div', { className: 'sol-options' });
      for (var oi = 0; oi < 4; oi++) {
        var cls = 'sol-opt';
        var tag = '';
        if (oi === q.answer) {
          cls += ' is-right';
          tag = r.selected === oi ? 'Your Answer • Correct' : 'Correct Answer';
        } else if (r.selected === oi) {
          cls += ' is-user-wrong';
          tag = 'Your Answer';
        }
        var oText = el('div', { className: 'option-text-wrap' });
        if (ui.solLang === 'en' || ui.solLang === 'bi') {
          oText.appendChild(el('span', { className: 'option-en', text: LETTERS[oi] + '. ' + q.optionsEn[oi] }));
        }
        if (ui.solLang === 'hi' || ui.solLang === 'bi') {
          oText.appendChild(el('span', { className: 'option-hi', text: (ui.solLang === 'hi' ? LETTERS[oi] + '. ' : '') + q.optionsHi[oi] }));
        }
        optsWrap.appendChild(el('div', { className: cls }, [
          oText,
          tag ? el('span', { className: 'sol-opt-tag', text: tag }) : null
        ]));
      }

      var expBox = el('div', { className: 'sol-exp' });
      if (ui.solLang === 'en' || ui.solLang === 'bi') expBox.appendChild(el('p', { className: 'fb-exp-en', text: q.expEn }));
      if (ui.solLang === 'hi' || ui.solLang === 'bi') expBox.appendChild(el('p', { className: 'fb-exp-hi', text: q.expHi }));
      expBox.appendChild(el('span', { className: 'sol-key-src', text: q.keySource || 'Official Key' }));

      host.appendChild(el('article', { className: 'sol-card' }, [head, bodyWrap, optsWrap, expBox]));
    }

    $('sol-count-label').textContent = 'Showing ' + shown + ' of ' + att.qIds.length + ' questions';
    if (shown === 0) {
      host.appendChild(el('div', { className: 'card', style: 'padding:28px;text-align:center;' }, [
        el('p', { className: 'muted-text', text: 'No questions match the selected filter or search query.' })
      ]));
    }
  }

  /* -----------------------------------------------------------
   * EXPORT CSV (UTF-8 BOM for Excel Hindi support)
   * ----------------------------------------------------------- */
  function csvCell(v) {
    var s = String(v === null || v === undefined ? '' : v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCSV() {
    if (!lastResult) return;
    var att = lastResult.attempt;
    var lines = [['Q.No', 'PDF Ref', 'Section', 'Topic', 'Exam', 'Question (EN)', 'Question (HI)', 'Selected', 'Correct', 'Status', 'Time (s)', 'Explanation (EN)'].map(csvCell).join(',')];
    for (var i = 0; i < att.qIds.length; i++) {
      var q = Q_MAP[att.qIds[i]];
      var r = att.responses[q.id] || createResponseEntry(false);
      var sel = typeof r.selected === 'number' ? LETTERS[r.selected] : '';
      var cor = LETTERS[q.answer];
      var st = sel === '' ? 'Unattempted' : (r.selected === q.answer ? 'Correct' : 'Incorrect');
      lines.push([i + 1, q.pdfLabel || q.pdfNo, sectionLabel(q.section, true), q.topic, q.exam, q.qEn, q.qHi, sel, cor, st, r.timeSec || 0, q.expEn].map(csvCell).join(','));
    }
    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = el('a', { href: url, download: (META.slug || 'mock') + '_report.csv' });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    announce('CSV report downloaded');
  }

  /* -----------------------------------------------------------
   * EVENT WIRING (addEventListener only — zero inline handlers)
   * ----------------------------------------------------------- */
  function bindEvents() {
    // Theme & Fullscreen
    document.addEventListener('click', function (e) {
      if (e.target.closest('.js-theme-toggle')) {
        toggleTheme();
      } else if (e.target.closest('.js-fullscreen-toggle')) {
        toggleFullscreen();
      }
    });

    document.addEventListener('fullscreenchange', function () {
      document.documentElement.classList.toggle('is-fullscreen', Boolean(document.fullscreenElement));
    });

    // Cross-tab theme sync
    window.addEventListener('storage', function (e) {
      if (e.key === KEYS.theme && (e.newValue === 'dark' || e.newValue === 'light')) {
        applyTheme(e.newValue, false);
      }
    });

    // System color scheme live change when no override set
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', function () {
          if (!localStorage.getItem(KEYS.theme)) {
            document.documentElement.removeAttribute('data-theme');
          }
        });
      }
    }

    // Reset dialog returnValue on close
    var dialogs = document.querySelectorAll('dialog');
    for (var di = 0; di < dialogs.length; di++) {
      dialogs[di].addEventListener('close', function () {
        this.returnValue = '';
      });
    }

    // Setup Events
    $('summary-lang-toggle').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-summary-lang]');
      if (!btn) return;
      var lang = btn.getAttribute('data-summary-lang');
      var all = this.querySelectorAll('button');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-active', all[i] === btn);
      var txt = $('summary-text');
      txt.textContent = SUMMARY_TEXT[lang] || SUMMARY_TEXT.en;
      txt.classList.toggle('hi', lang === 'hi');
    });

    $('topic-chips').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-topic]');
      if (!btn) return;
      setupConfig.topic = btn.getAttribute('data-topic');
      renderSetupTopics();
      updateSetupStats();
    });

    $('mode-switch').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-mode]');
      if (!btn) return;
      setupConfig.mode = btn.getAttribute('data-mode');
      var all = this.querySelectorAll('button');
      for (var i = 0; i < all.length; i++) {
        var active = all[i] === btn;
        all[i].classList.toggle('is-active', active);
        all[i].setAttribute('aria-pressed', active ? 'true' : 'false');
      }
      updateSetupStats();
    });

    ['select-set', 'select-duration', 'select-marking'].forEach(function (id) {
      $(id).addEventListener('change', updateSetupStats);
    });

    $('chk-declaration').addEventListener('change', function () {
      if (this.checked) $('declaration-error').hidden = true;
    });

    $('btn-start').addEventListener('click', function () {
      if (!$('chk-declaration').checked) {
        $('declaration-error').hidden = false;
        $('chk-declaration').focus();
        return;
      }
      var list = getSetupFilteredQuestions();
      if (list.length === 0) return;
      var setVal = $('select-set').value;
      var setLabel = setVal === 'all' ? 'All' : (setVal === 'part-a' ? 'Part A' : 'Part B');
      if (setupConfig.topic !== 'All') setLabel = setupConfig.topic;
      startSession({
        questions: list,
        candidate: $('input-name').value.trim() || 'Candidate',
        mode: setupConfig.mode,
        setLabel: setLabel,
        markingKey: $('select-marking').value,
        lang: $('select-lang').value,
        showTag: $('chk-show-tag').checked,
        shuffle: $('chk-shuffle').checked,
        durationSec: parseInt($('select-duration').value, 10) * 60
      });
    });

    $('btn-resume').addEventListener('click', function () {
      var saved = readJSON(KEYS.attempt, null);
      if (saved && Array.isArray(saved.qIds) && saved.qIds.length > 0 && !saved.submitted) {
        session = saved;
        ui.paused = false;
        ui.paletteFilter = 'all';
        enterExamView();
      }
    });

    $('btn-discard').addEventListener('click', function () {
      removeKey(KEYS.attempt);
      renderResumeBanner();
      announce('Saved attempt discarded');
    });

    $('btn-clear-history').addEventListener('click', function () {
      removeKey(KEYS.history);
      renderHistoryTable();
    });

    // Exam Toolbar & Controls
    $('btn-font-dec').addEventListener('click', function () { setFontScale(-0.08, false); });
    $('btn-font-reset').addEventListener('click', function () { setFontScale(0, true); });
    $('btn-font-inc').addEventListener('click', function () { setFontScale(0.08, false); });

    $('btn-pause').addEventListener('click', function () {
      ui.paused = !ui.paused;
      updatePauseUI();
      announce(ui.paused ? 'Test paused' : 'Test resumed');
    });
    $('btn-resume-pause').addEventListener('click', function () {
      ui.paused = false;
      updatePauseUI();
    });

    $('btn-new-test-exam').addEventListener('click', function () {
      $('dialog-new-test').showModal();
    });
    $('btn-confirm-new-test').addEventListener('click', function () {
      saveSession();
      $('dialog-new-test').close();
      renderResumeBanner();
      renderHistoryTable();
      showView('setup');
    });

    $('section-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-section]');
      if (!btn) return;
      var sid = btn.getAttribute('data-section');
      for (var i = 0; i < session.qIds.length; i++) {
        if (Q_MAP[session.qIds[i]].section === sid) {
          jumpTo(i);
          return;
        }
      }
    });

    $('exam-lang-switch').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lang]');
      if (!btn || !session) return;
      session.lang = btn.getAttribute('data-lang');
      saveSession();
      syncToolbarControls();
      renderQuestionCard();
    });

    $('btn-toggle-tag').addEventListener('click', function () {
      if (!session) return;
      session.showTag = !session.showTag;
      saveSession();
      syncToolbarControls();
      renderQuestionCard();
    });

    // 4 Palette Hide/Show triggers (button, seam handle, pill, key P)
    $('btn-hide-palette').addEventListener('click', togglePaletteHidden);
    $('seam-handle').addEventListener('click', togglePaletteHidden);
    $('btn-show-palette-pill').addEventListener('click', togglePaletteHidden);

    // Options change & eliminate
    $('q-options-list').addEventListener('change', function (e) {
      if (e.target.classList.contains('option-radio')) {
        selectOption(parseInt(e.target.value, 10));
      }
    });
    $('q-options-list').addEventListener('click', function (e) {
      var elim = e.target.closest('button[data-elim-index]');
      if (elim) {
        toggleEliminate(parseInt(elim.getAttribute('data-elim-index'), 10));
      }
    });
    $('q-options-list').addEventListener('contextmenu', function (e) {
      var lbl = e.target.closest('label[data-opt-index]');
      if (lbl) {
        e.preventDefault();
        toggleEliminate(parseInt(lbl.getAttribute('data-opt-index'), 10));
      }
    });

    $('btn-bookmark').addEventListener('click', toggleBookmark);
    $('btn-check-answer').addEventListener('click', checkPracticeAnswer);
    $('btn-mark-next').addEventListener('click', markAndNext);
    $('btn-clear').addEventListener('click', clearResponse);
    $('btn-prev').addEventListener('click', function () { jumpTo(session.currentIndex - 1); });
    $('btn-save-next').addEventListener('click', saveAndNext);
    $('btn-exam-submit-inline').addEventListener('click', openSubmitDialog);

    // Palette Interactions (Desktop + Mobile Drawer)
    function handlePaletteClick(e, closeMobile) {
      var cBtn = e.target.closest('button[data-pfilter]');
      if (cBtn) {
        var f = cBtn.getAttribute('data-pfilter');
        ui.paletteFilter = ui.paletteFilter === f ? 'all' : f;
        renderPalette();
        return;
      }
      var jBtn = e.target.closest('button[data-jump]');
      if (jBtn) {
        jumpTo(parseInt(jBtn.getAttribute('data-jump'), 10));
        if (closeMobile) $('dialog-palette-mobile').close();
        return;
      }
      var mAct = e.target.closest('button[data-mob-action]');
      if (mAct) {
        var act = mAct.getAttribute('data-mob-action');
        $('dialog-palette-mobile').close();
        if (act === 'paper') openPaperDialog();
        else if (act === 'shortcuts') $('dialog-shortcuts').showModal();
        else if (act === 'submit') openSubmitDialog();
      }
    }

    $('palette-aside').addEventListener('click', function (e) { handlePaletteClick(e, false); });
    $('mobile-palette-host').addEventListener('click', function (e) { handlePaletteClick(e, true); });
    $('btn-palette-reset').addEventListener('click', function () {
      ui.paletteFilter = 'all';
      renderPalette();
    });

    $('btn-mobile-palette').addEventListener('click', function () {
      syncMobilePaletteHost();
      $('dialog-palette-mobile').showModal();
    });
    $('btn-close-mobile-palette').addEventListener('click', function () {
      $('dialog-palette-mobile').close();
    });

    $('btn-paper-view').addEventListener('click', openPaperDialog);
    $('paper-view-body').addEventListener('click', function (e) {
      var jb = e.target.closest('button[data-paper-jump]');
      if (!jb) return;
      $('dialog-paper').close();
      jumpTo(parseInt(jb.getAttribute('data-paper-jump'), 10));
    });
    $('btn-shortcuts').addEventListener('click', function () {
      $('dialog-shortcuts').showModal();
    });
    $('btn-submit-test').addEventListener('click', openSubmitDialog);
    $('btn-confirm-submit').addEventListener('click', function () {
      $('dialog-submit').close();
      submitTest();
    });

    // Result Screen Controls
    $('btn-export-csv').addEventListener('click', exportCSV);
    $('btn-print').addEventListener('click', function () { window.print(); });
    $('btn-retry-wrong').addEventListener('click', function () {
      if (!lastResult || lastResult.wrongIds.length === 0) return;
      var subset = lastResult.wrongIds.map(function (id) { return Q_MAP[id]; }).filter(Boolean);
      startSession({
        questions: subset,
        candidate: lastResult.attempt.candidate,
        mode: 'practice',
        setLabel: 'Retry Wrong (' + subset.length + ')',
        markingKey: lastResult.attempt.markingKey,
        lang: lastResult.attempt.lang,
        showTag: lastResult.attempt.showTag,
        shuffle: false,
        durationSec: 0
      });
    });
    $('btn-new-test-result').addEventListener('click', function () {
      renderResumeBanner();
      renderHistoryTable();
      showView('setup');
    });

    $('sol-lang-switch').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-sol-lang]');
      if (!btn || !lastResult) return;
      ui.solLang = btn.getAttribute('data-sol-lang');
      syncSolLangControls();
      renderSolutionsList(lastResult);
    });

    $('sol-filter-chips').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-sol-filter]');
      if (!btn || !lastResult) return;
      ui.solFilter = btn.getAttribute('data-sol-filter');
      renderSolFilterChips(lastResult);
      renderSolutionsList(lastResult);
    });

    $('sol-search-input').addEventListener('input', function () {
      if (!lastResult) return;
      ui.solQuery = this.value;
      renderSolutionsList(lastResult);
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', function (e) {
      if (ui.view !== 'exam' || ui.paused) return;
      if (document.querySelector('dialog[open]')) return;
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' && e.target.type !== 'radio') return;
      if (tag === 'select' || tag === 'textarea') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      var k = e.key.toLowerCase();
      if (k === '1' || k === 'a') { e.preventDefault(); selectOption(0); }
      else if (k === '2') { e.preventDefault(); selectOption(1); }
      else if (k === '3') { e.preventDefault(); selectOption(2); }
      else if (k === '4' || k === 'd') { e.preventDefault(); selectOption(3); }
      else if (k === 'b') { e.preventDefault(); toggleBookmark(); }
      else if (k === 'c') { e.preventDefault(); clearResponse(); }
      else if (k === 'm') { e.preventDefault(); markAndNext(); }
      else if (k === 'p') { e.preventDefault(); togglePaletteHidden(); }
      else if (k === 'enter') {
        if (tag === 'button') return;
        e.preventDefault();
        saveAndNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        saveAndNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpTo(session.currentIndex - 1);
      }
    });
  }

  /* Wait — fix shortcut B vs Option B conflict cleanly! */
  /* In keyboard spec: A-D / 1-4 select, B bookmark. Give priority to A/1, 2, 3, 4 for options and C/D/B carefully!
   * Wait: user requested: "A-D / 1-4 select, Enter Save & Next, <-/-> Prev/Next, M Mark & Next, C Clear, B Bookmark, P Hide/Show Palette."
   * On B key: if user presses B, Bookmark is explicitly listed in spec AND 1-4 can always select option 2.
   * Let's make sure the Shortcuts modal explicitly notes B = Bookmark, 1-4 = Select A-D (and A/C/D conflicts resolved!). Wait, actually C = Clear too!
   * Let's keep: 1-4 always select A-D; A selects A; C clears; B bookmarks; D selects D; Enter Save & Next; ArrowLeft/ArrowRight Prev/Next; M Mark & Next; P Toggle Palette. Wait, that matches our keydown above cleanly (except remove dead 'b && shiftKey'). Let's polish cleanly after syntax check if needed! */

  /* -----------------------------------------------------------
   * INITIALIZE
   * ----------------------------------------------------------- */
  function init() {
    $('setup-title').textContent = META.title || 'Stone Age (Ancient History)';
    $('setup-subtitle').textContent = META.subtitle || 'Bilingual CBT Mock Test';
    $('setup-key-note').textContent = META.officialKeyNote || '';
    renderSetupTopics();
    updateSetupStats();
    renderResumeBanner();
    renderHistoryTable();
    bindEvents();
    applyTheme(currentTheme(), false);
  }

  init();
})();
