/* Sport Quest — app: screens, quiz logic, dialogue with lip-sync, language switching. */
(function () {
  'use strict';

  var I18N = window.SQ_I18N, QUIZ = window.SQ_QUIZZES, SQ = window.SQChar;
  var LANGS = I18N.langs.map(function (l) { return l.code; });
  var ORDER = ['gym', 'skating', 'swimming'];
  var CAST = { gym: ['ben'], skating: ['lina', 'mia'], swimming: ['max'] };
  var WIN_POSE = { ben: 'flex', max: 'cheer', lina: 'cheer', mia: 'flex' };

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  function initialLang() {
    var saved = store.get('sq.lang');
    if (LANGS.indexOf(saved) >= 0) return saved;
    var prefs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < prefs.length; i++) {
      var c = String(prefs[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(c) >= 0) return c;
    }
    return 'en';
  }

  var state = {
    lang: initialLang(),
    screen: 'home',   // home | quiz | result
    quest: null,
    index: 0,
    answers: [],      // chosen option index per question — survives language switches
    dialogue: null,   // [{who, key, n, vars, pose, mood, others}] — text is resolved in the current language
    after: null       // pose for the speaker once the dialogue ends
  };

  var app = document.getElementById('app');
  var live = document.getElementById('live');

  /* ---------- helpers ---------- */
  function t(key, vars) {
    var s = I18N.ui[state.lang][key];
    if (s == null) s = I18N.ui.en[key];
    if (typeof s === 'string' && vars) s = s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k]; });
    return s;
  }
  function loc(obj) {
    var s = obj[state.lang] || obj.en;
    // French punctuation: keep « » ? ! : ; glued to their word so they never wrap alone
    return state.lang === 'fr' ? s.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ') : s;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function questions() { return QUIZ[state.quest]; }
  function cast() { return CAST[state.quest]; }
  function speakerAt(i) { return cast().length > 1 ? i % 2 : 0; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function bestOf(q) { var v = store.get('sq.best.' + q); return v == null ? null : +v; }
  function score() {
    var qs = questions(), c = 0;
    state.answers.forEach(function (a, i) { if (a === qs[i].correct) c++; });
    return c;
  }
  function announce(msg) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); }

  function lineText(ln) {
    var id = cast()[ln.who], s;
    if (ln.key === 'cue') s = I18N.cues[state.lang][ln.n % I18N.cues[state.lang].length];
    else {
      var set = I18N.lines[id][state.lang] || I18N.lines[id].en;
      s = set[ln.key];
      if (Array.isArray(s)) s = s[ln.n % s.length];
    }
    return ln.vars ? s.replace(/\{(\w+)\}/g, function (_, k) { return ln.vars[k]; }) : s;
  }

  /* ---------- deco icons for quest cards ---------- */
  var DECO = {
    gym: '<svg class="deco" viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M30 40h50M30 28v24M80 28v24M22 34v12M88 34v12"/><path d="M220 150h50M220 138v24M270 138v24M212 144v12M278 144v12"/><circle cx="250" cy="50" r="18"/><path d="M40 160l14-14 14 14 14-14"/></g></svg>',
    skating: '<svg class="deco" viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M50 30v40M30 50h40M36 36l28 28M64 36l-28 28"/><path d="M240 40v30M225 55h30M229 44l22 22M251 44l-22 22"/><path d="M20 180q60-30 130 0t130 0"/><circle cx="235" cy="150" r="10"/><circle cx="265" cy="150" r="10"/></g></svg>',
    swimming: '<svg class="deco" viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M10 60q25-18 50 0t50 0t50 0t50 0t50 0t50 0"/><path d="M10 100q25-18 50 0t50 0t50 0t50 0t50 0t50 0" opacity=".6"/><circle cx="60" cy="160" r="8"/><circle cx="80" cy="140" r="5"/><circle cx="250" cy="170" r="10"/></g></svg>'
  };

  function castHTML(quest, poses) {
    return CAST[quest].map(function (id, i) { return SQ.build(id, { pose: (poses && poses[i]) || 'idle' }); }).join('');
  }

  /* ---------- language switcher & footer ---------- */
  function renderChrome() {
    document.documentElement.lang = state.lang === 'pt' ? 'pt-PT' : state.lang;
    var nav = document.getElementById('langs');
    nav.setAttribute('aria-label', t('lang'));
    nav.innerHTML = I18N.langs.map(function (l) {
      return '<button type="button" data-lang="' + l.code + '" lang="' + l.code + '" title="' + esc(l.label) + '" aria-label="' + esc(l.label) + '" aria-pressed="' + (l.code === state.lang) + '">' + l.short + '</button>';
    }).join('');
    document.getElementById('foot').textContent = t('foot');
    document.title = state.screen === 'home' ? 'Sport Quest' : t(state.quest) + ' — Sport Quest';
  }

  /* ---------- screens ---------- */
  function renderHome() {
    var cards = ORDER.map(function (q) {
      var b = bestOf(q);
      return '<article class="quest" data-quest="' + q + '">' +
        '<div class="quest-art">' + DECO[q] + '<div class="' + (CAST[q].length > 1 ? 'duo' : 'solo') + '" style="display:flex;align-items:flex-end">' + castHTML(q) + '</div></div>' +
        '<div class="quest-body">' +
          '<div class="quest-top"><h3>' + esc(t(q)) + '</h3>' + (b == null ? '' : '<span class="best">' + esc(t('best', { p: b })) + '</span>') + '</div>' +
          '<p class="quest-host">' + esc(t(q + '_h')) + '</p>' +
          '<p class="quest-desc">' + esc(t(q + '_d')) + '</p>' +
          '<div class="quest-foot"><span>' + esc(t('nq')) + '</span><button type="button" class="quest-go" data-start="' + q + '">' + esc(t('start')) + ' →</button></div>' +
        '</div></article>';
    }).join('');
    app.innerHTML = '<div class="screen home">' +
      '<section class="hero"><p class="eyebrow">' + esc(t('stats')) + '</p><h1>Sport Quest</h1><p class="lead">' + esc(t('tagline')) + '</p></section>' +
      '<h2 class="section-title">' + esc(t('choose')) + '</h2><div class="quests">' + cards + '</div></div>';
  }

  function headHTML() {
    var n = state.screen === 'quiz' ? (state.index + 1) + '/10' : '';
    var segs = questions().map(function (q, i) {
      var a = state.answers[i];
      var cls = a == null ? (i === state.index && state.screen === 'quiz' ? 'cur' : '') : (a === q.correct ? 'ok' : 'bad');
      return '<span class="' + cls + '"></span>';
    }).join('');
    return '<div class="quiz-head"><button type="button" class="back" data-action="home">← ' + esc(t('back')) + '</button>' +
      '<div class="quiz-title">' + esc(t(state.quest)) + ' <span>· ' + esc(t(state.quest + '_h')) + '</span></div>' +
      '<div class="counter">' + n + '</div></div><div class="progress" aria-hidden="true">' + segs + '</div>';
  }

  function stageHTML() {
    return '<aside class="stage" data-count="' + cast().length + '" data-speaker="0">' +
      '<div class="bubble" role="button" tabindex="0" aria-label="' + esc(t('skip')) + '" title="' + esc(t('skip')) + '">' +
        '<div class="bubble-name"></div><p class="bubble-text" aria-hidden="true"><span class="typed"></span><span class="rest"></span></p></div>' +
      '<div class="cast">' + castHTML(state.quest) + '</div></aside>';
  }

  function cardHTML() {
    var q = questions()[state.index];
    var chosen = state.answers[state.index];
    var done = chosen != null;
    var letters = t('letters');
    var opts = q.options.map(function (o, i) {
      var cls = 'opt', mark = '';
      if (done) {
        if (i === q.correct) { cls += ' is-right'; mark = '✓'; }
        else if (i === chosen) { cls += ' is-wrong'; mark = '✗'; }
        else cls += ' is-dim';
      }
      return '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (done ? ' disabled' : '') + '>' +
        '<span class="key">' + letters[i] + '</span><span class="opt-text">' + esc(loc(o)) + '</span><span class="mark" aria-hidden="true">' + mark + '</span></button>';
    }).join('');
    var fb = '';
    if (done) {
      var ok = chosen === q.correct;
      fb = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><p class="fb-title">' + (ok ? '✓ ' : '✗ ') + esc(t(ok ? 'ok' : 'bad')) + '</p>' +
        '<p class="fb-text">' + esc(loc(q.explain)) + '</p></div>' +
        '<div class="actions"><button type="button" class="btn primary" data-action="next">' + esc(t(state.index < 9 ? 'next' : 'finish')) + ' →</button></div>';
    }
    return '<p class="q-label">' + esc(t('qof', { n: state.index + 1, t: 10 })) + '</p>' +
      '<h2 class="q-text" tabindex="-1">' + esc(loc(q.q)) + '</h2>' +
      '<div class="options" role="group" aria-label="' + esc(loc(q.q)) + '">' + opts + '</div>' + fb;
  }

  function renderQuiz() {
    app.innerHTML = '<div class="screen quiz" data-quest="' + state.quest + '">' + headHTML() +
      '<div class="quiz-grid">' + stageHTML() + '<section class="card" id="card">' + cardHTML() + '</section></div></div>';
  }

  function updateQuiz() { // keep the stage (and its running animations), refresh header + card
    var scr = app.querySelector('.screen.quiz');
    var head = headHTML();
    var tmp = document.createElement('div'); tmp.innerHTML = head;
    scr.replaceChild(tmp.children[0], scr.querySelector('.quiz-head'));
    scr.replaceChild(tmp.children[0], scr.querySelector('.progress'));
    document.getElementById('card').innerHTML = cardHTML();
  }

  function renderResult() {
    var c = score(), pct = c * 10, tier = pct >= 80 ? 'high' : pct >= 50 ? 'mid' : 'low';
    var C = 2 * Math.PI * 52;
    var letters = t('letters');
    var items = questions().map(function (q, i) {
      var a = state.answers[i], ok = a === q.correct;
      return '<li class="' + (ok ? 'ok' : 'bad') + '"><details' + (ok ? '' : ' open') + '><summary><span class="badge">' + (ok ? '✓' : '✗') + '</span><span>' + (i + 1) + '. ' + esc(loc(q.q)) + '</span></summary>' +
        '<div class="rv-body"><p><b>' + esc(t('yours')) + ':</b> ' + letters[a] + ') ' + esc(loc(q.options[a])) + '</p>' +
        (ok ? '' : '<p><b>' + esc(t('right')) + ':</b> ' + letters[q.correct] + ') ' + esc(loc(q.options[q.correct])) + '</p>') +
        '<p class="rv-ex">' + esc(loc(q.explain)) + '</p></div></details></li>';
    }).join('');
    app.innerHTML = '<div class="screen result" data-quest="' + state.quest + '">' + headHTML() +
      '<div class="quiz-grid">' + stageHTML() +
        '<section class="card score-card"><p class="q-label">' + esc(t('result')) + '</p>' +
          '<div class="ring" role="img" aria-label="' + pct + '%"><svg viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="52"/>' +
          '<circle class="val" cx="60" cy="60" r="52" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-target="' + (C * (1 - pct / 100)).toFixed(1) + '"/></svg>' +
          '<div class="ring-num">' + pct + '%</div></div>' +
          '<h2>' + esc(t(tier)) + '</h2><p>' + esc(t('score', { c: c, t: 10 })) + '</p>' +
          '<div class="actions"><button type="button" class="btn primary" data-action="retry">↻ ' + esc(t('retry')) + '</button>' +
          '<button type="button" class="btn" data-action="home">' + esc(t('all')) + '</button></div></section></div>' +
      '<h3 class="review-title">' + esc(t('review')) + '</h3><ol class="review">' + items + '</ol></div>';
    var ring = app.querySelector('.ring .val');
    requestAnimationFrame(function () { requestAnimationFrame(function () { ring.style.strokeDashoffset = ring.getAttribute('data-target'); }); });
  }

  function render() {
    renderChrome();
    if (state.screen === 'home') { speechToken++; renderHome(); return; }
    if (state.screen === 'quiz') renderQuiz(); else renderResult();
    play();
  }

  /* ---------- dialogue: typewriter + lip-sync ---------- */
  var speechToken = 0, skipLine = false;

  function charEls() { return app.querySelectorAll('.cast .sq-char'); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function typeLine(el, text, token) {
    return new Promise(function (resolve) {
      var typed = app.querySelector('.bubble .typed'), rest = app.querySelector('.bubble .rest');
      var chars = Array.from(text), i = 0, lastMouth = 0;
      skipLine = false;
      el.classList.add('talking');
      function end(ok) { el.classList.remove('talking'); SQ.rest(el); resolve(ok); }
      function step() {
        if (token !== speechToken || !typed.isConnected) return end(false);
        i = skipLine ? chars.length : i + 1;
        typed.textContent = chars.slice(0, i).join('');
        rest.textContent = chars.slice(i).join('');
        var ch = chars[i - 1] || ' ', now = Date.now(), pause = /[.!?…]/.test(ch) ? 240 : /[,;:—]/.test(ch) ? 130 : 0;
        if (pause || now - lastMouth > 70) { SQ.setMouth(el, SQ.mouthFor(ch)); lastMouth = now; } // ~14 mouth shapes/s reads as speech
        if (i >= chars.length) return end(true);
        setTimeout(step, pause || 30);
      }
      step();
    });
  }

  function play() {
    var lines = state.dialogue, after = state.after;
    var token = ++speechToken;
    if (!lines || !lines.length) return;
    var els = charEls(), stage = app.querySelector('.stage');
    (async function () {
      for (var k = 0; k < lines.length; k++) {
        var ln = lines[k], el = els[ln.who];
        for (var j = 0; j < els.length; j++) {
          if (j === ln.who) continue;
          els[j].classList.add('quiet');
          SQ.setPose(els[j], (ln.others && ln.others.pose) || 'idle');
          SQ.setMood(els[j], (ln.others && ln.others.mood) || 'happy');
        }
        el.classList.remove('quiet');
        SQ.setPose(el, ln.pose || 'idle');
        SQ.setMood(el, ln.mood || 'happy');
        stage.setAttribute('data-speaker', ln.who);
        app.querySelector('.bubble-name').textContent = loc(I18N.names[cast()[ln.who]]);
        if (!(await typeLine(el, lineText(ln), token))) return;
        if (k < lines.length - 1) { await sleep(700); if (token !== speechToken) return; }
      }
      if (after) SQ.setPose(els[lines[lines.length - 1].who], after);
    })();
  }

  /* ---------- quiz flow ---------- */
  function cueLine(i) {
    return { who: speakerAt(i), key: 'cue', n: i, vars: { n: i + 1 }, pose: i % 2 ? 'point' : 'explain', mood: 'neutral' };
  }

  function startQuest(q, pushHistory) {
    state.screen = 'quiz'; state.quest = q; state.index = 0; state.answers = [];
    state.dialogue = cast().map(function (id, i) { return { who: i, key: 'intro', pose: 'wave', mood: 'happy' }; }).concat([cueLine(0)]);
    state.after = 'think';
    if (pushHistory) try { history.pushState({ sq: 1 }, ''); } catch (e) { /* file:// */ }
    render();
    window.scrollTo(0, 0);
  }

  function answer(i) {
    if (state.screen !== 'quiz' || state.answers[state.index] != null) return;
    var q = questions()[state.index], ok = i === q.correct, who = speakerAt(state.index);
    state.answers[state.index] = i;
    state.dialogue = [{
      who: who, key: ok ? 'correct' : 'wrong', n: rnd(2),
      pose: ok ? WIN_POSE[cast()[who]] : 'shrug', mood: ok ? 'happy' : 'sad',
      others: ok ? { pose: 'cheer', mood: 'happy' } : { pose: 'idle', mood: 'sad' }
    }];
    state.after = null;
    updateQuiz();
    play();
    announce(t(ok ? 'ok' : 'bad') + ' ' + loc(q.explain));
    var next = app.querySelector('[data-action="next"]');
    if (next) next.focus({ preventScroll: true });
  }

  function next() {
    if (state.answers[state.index] == null) return;
    if (state.index < 9) {
      state.index++;
      state.dialogue = [cueLine(state.index)];
      state.after = 'think';
      updateQuiz();
      play();
      var top = app.querySelector('.quiz-head').getBoundingClientRect().top + window.scrollY - 70;
      if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      app.querySelector('.q-text').focus({ preventScroll: true });
    } else {
      var c = score(), pct = c * 10, b = bestOf(state.quest);
      if (b == null || pct > b) store.set('sq.best.' + state.quest, pct);
      var tier = pct >= 80 ? 'high' : pct >= 50 ? 'mid' : 'low';
      state.screen = 'result';
      state.dialogue = cast().map(function (id, i) {
        return { who: i, key: tier, pose: tier === 'high' ? WIN_POSE[id] : tier === 'mid' ? 'wave' : 'explain', mood: tier === 'low' ? 'neutral' : 'happy', others: { pose: tier === 'high' ? 'cheer' : 'idle', mood: 'happy' } };
      });
      state.after = tier === 'high' ? 'cheer' : 'idle';
      render();
      window.scrollTo(0, 0);
    }
  }

  function goHome(fromPop) {
    state.screen = 'home'; state.quest = null; state.dialogue = null;
    render();
    window.scrollTo(0, 0);
    if (!fromPop && history.state && history.state.sq) history.back();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, .bubble');
    if (!b) return;
    if (b.hasAttribute('data-lang')) {
      if (b.getAttribute('data-lang') === state.lang) return;
      state.lang = b.getAttribute('data-lang');
      store.set('sq.lang', state.lang);
      render(); // state (quest, question, answers, score) is untouched — only texts change
      return;
    }
    if (b.hasAttribute('data-start')) return startQuest(b.getAttribute('data-start'), true);
    if (b.hasAttribute('data-opt')) return answer(+b.getAttribute('data-opt'));
    if (b.classList.contains('bubble')) { skipLine = true; return; }
    var a = b.getAttribute('data-action');
    if (a === 'next') next();
    else if (a === 'home') goHome(false);
    else if (a === 'retry') startQuest(state.quest, false);
  });

  document.getElementById('brand').addEventListener('click', function (e) { e.preventDefault(); if (state.screen !== 'home') goHome(false); });

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.classList && e.target.classList.contains('bubble') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); skipLine = true; return; }
    if (state.screen !== 'quiz') return;
    var k = e.key.toLowerCase(), idx = '1234'.indexOf(k);
    if (idx < 0) idx = 'abcd'.indexOf(k);
    if (idx >= 0) { answer(idx); return; }
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && state.answers[state.index] != null) next();
  });

  window.addEventListener('popstate', function () { if (state.screen !== 'home') goHome(true); });

  // Home: characters wave when their card is hovered or focused
  function homeWave(e, on) {
    if (state.screen !== 'home') return;
    var card = e.target.closest && e.target.closest('.quest');
    if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
    card.querySelectorAll('.sq-char').forEach(function (el) { SQ.setPose(el, on ? 'wave' : 'idle'); });
  }
  app.addEventListener('mouseover', function (e) { homeWave(e, true); });
  app.addEventListener('mouseout', function (e) { homeWave(e, false); });
  app.addEventListener('focusin', function (e) { homeWave(e, true); });
  app.addEventListener('focusout', function (e) { homeWave(e, false); });

  render();
})();
