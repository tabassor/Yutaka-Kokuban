/* 豊かな日本語 — Mode classe : moteur d'affichage */
(function () {
  'use strict';
  const COURSE = window.COURSE;
  let L = null;
  const KVG = window.KVG || {};

  /* ================= utilitaires ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ynclasse.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ynclasse.' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  };
  const ICON = {
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>',
    timer: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    dice: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M7 5v14l12-7z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
  };
  const icon = n => h('span', { html: ICON[n], style: 'display:inline-flex' });

  /* ================= markup japonais ================= */
  const KANJI_RUN = /([々㐀-鿿]+)\[([^\]]+)\]/g;
  const rubyize = s => esc(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>').replace(KANJI_RUN, '<ruby>$1<rt>$2</rt></ruby>');
  const baseOf = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1').replace(/\[[^\]]*\]/g, '');
  const kanaOf = s => s.replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(KANJI_RUN, '$2');

  const DIDX = new Map();
  for (const e of window.DICT) {
    e.base = baseOf(e.k);
    DIDX.set(e.base, e);
    (e.alt || []).forEach(a => DIDX.set(a, e));
  }
  /* lecture en kana : un mot écrit en kana trouve aussi son entrée en kanji (première entrée gagnante) */
  for (const e of window.DICT) {
    const kr = (e.r || '').replace(/[（(].*$/, '').split('／')[0].replace(/^～/, '').trim();
    if (/^[ぁ-ゖァ-ヺー]+$/.test(kr) && !DIDX.has(kr)) DIDX.set(kr, e);
  }
  /* mots de la leçon : liste explicite (L.vocab) sinon champ l du dictionnaire */
  const lessonWords = () => { const set = L.vocab ? new Set(L.vocab) : null, seen = new Set(); return window.DICT.filter(e => (set ? set.has(e.base) : e.l === L.n) && !seen.has(e.base) && seen.add(e.base)); };
  const PUNCT = /^[。、！？「」（）()・／：…]+$/;

  function tokens(markup) {
    return markup.split(' ').filter(t => t !== '').map(t => {
      if (t === '　') return { kind: 'gap' };
      if (t === '＿') return { kind: 'blank' };
      let surf = t, key = null;
      const eq = t.indexOf('=');
      if (eq > 0) { surf = t.slice(0, eq); key = t.slice(eq + 1); }
      const base = baseOf(surf);
      const entry = DIDX.get(key || base) || null;
      return { kind: 'word', surf, base, kana: kanaOf(surf), entry };
    });
  }
  /* rend un markup en HTML ; opts.click (dico), opts.blank(i) -> html */
  function jp(markup, opts = {}) {
    let bi = 0;
    return tokens(markup).map(t => {
      if (t.kind === 'gap') return '<span class="gap"></span>';
      if (t.kind === 'blank') return opts.blank ? opts.blank(bi++) : '<span class="blank">　</span>';
      const html = rubyize(t.surf);
      if (opts.click !== false && t.entry && !PUNCT.test(t.base)) {
        return `<span class="w${t.entry.c === 'particule' ? ' part' : ''}" data-k="${esc(t.entry.base)}">${html}</span>`;
      }
      return html;
    }).join('');
  }
  const kanaLine = markup => tokens(markup).map(t => t.kind === 'word' ? t.kana : '').join('');
  /* texte français contenant du japonais en markup (fiches) */
  const mixed = s => rubyize(s.replace(/=[^\s,.;:!?)]+/g, '')).replace(/&lt;(\/?)(b|u|i)&gt;/g, '<$1$2>').replace(/ (?=[、。])/g, '');

  /* ================= conjugaison ================= */
  let VERBS = [];
  const setVerbs = () => { VERBS = L.verbs.map(b => DIDX.get(b)).filter(Boolean); };
  const ROW = { I: { う: 'い', く: 'き', ぐ: 'ぎ', す: 'し', つ: 'ち', ぬ: 'に', ぶ: 'び', む: 'み', る: 'り' },
    A: { う: 'わ', く: 'か', ぐ: 'が', す: 'さ', つ: 'た', ぬ: 'な', ぶ: 'ば', む: 'ま', る: 'ら' }, E: { う: 'え', く: 'け', ぐ: 'げ', す: 'せ', つ: 'て', ぬ: 'ね', ぶ: 'べ', む: 'め', る: 'れ' } };
  const isSuru = v => v.grp === 3 && v.base !== '来る' && /する$/.test(v.base);
  const suruStem = v => v.k.slice(0, -2);
  /* forme て et forme ない */
  const TE1 = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };
  function teForm(v) {
    const last = v.k.slice(-1), stem = v.k.slice(0, -1);
    if (v.grp === 1) return (v.base === '行く' || v.base.endsWith('て行く')) ? stem + 'って' : stem + TE1[last];
    if (v.grp === 2) return stem + 'て';
    return isSuru(v) ? suruStem(v) + 'して' : '来[き]て';
  }
  function naiForm(v) {
    const last = v.k.slice(-1), stem = v.k.slice(0, -1);
    if (v.base === 'ある') return 'ない';
    if (v.grp === 1) return stem + ROW.A[last] + 'ない';
    if (v.grp === 2) return stem + 'ない';
    return isSuru(v) ? suruStem(v) + 'しない' : '来[こ]ない';
  }
  function teWrong(v) {
    const last = v.k.slice(-1), stem = v.k.slice(0, -1), ms = masuStem(v);
    if (v.grp === 1) return [...new Set(['って', 'んで', 'いて', 'して'].map(e => stem + e).concat([ms + 'て']))];
    if (v.grp === 2) return [stem + 'って', stem + 'んで', v.k + 'て'];
    return isSuru(v) ? [suruStem(v) + 'すて', suruStem(v) + 'しって', suruStem(v) + 'すって'] : ['来[く]て', '来[こ]て', '来[く]って'];
  }
  function naiWrong(v) {
    const last = v.k.slice(-1), stem = v.k.slice(0, -1), ms = masuStem(v);
    if (v.base === 'ある') return ['あらない', 'ありない', 'あない'];
    if (v.grp === 1) return [ms + 'ない', stem + 'あない', stem + ROW.E[last] + 'ない', v.k + 'ない'].filter(x => x !== naiForm(v));
    if (v.grp === 2) return [stem + 'らない', stem + 'りない', v.k + 'ない'];
    return isSuru(v) ? [suruStem(v) + 'すない', suruStem(v) + 'せない', suruStem(v) + 'さない'] : ['来[き]ない', '来[く]ない', '来[く]らない'];
  }
  function masuStem(v) {
    const last = v.k.slice(-1), stem = v.k.slice(0, -1);
    if (v.grp === 1) return stem + ROW.I[last];
    if (v.grp === 2) return stem;
    return isSuru(v) ? suruStem(v) + 'し' : '来[き]';
  }
  const ENDING = { masu: 'ます', neg: 'ません', past: 'ました', pastneg: 'ませんでした', tai: 'たいです', takunai: 'たくないです', masenka: 'ませんか', masho: 'ましょう' };
  function conj(v, form) {
    if (form === 'dict') return v.k;
    if (form === 'te') return teForm(v);
    if (form === 'nai') return naiForm(v);
    return masuStem(v) + ENDING[form];
  }
  function wrongStems(v) {
    const last = v.k.slice(-1), stem = v.k.slice(0, -1);
    if (v.grp === 1) {
      const w = [stem + ROW.A[last], stem + ROW.E[last], v.k];
      if (last === 'る') w.push(stem);
      return w;
    }
    if (v.grp === 2) return [stem + 'り', stem + 'れ', v.k];
    return v.base === 'する' ? ['す', 'しり', 'せ', 'する'] : ['来[く]り', '来[こ]', '来[く]', '来[く]る'];
  }
  function wrongDicts(v) {
    const ms = masuStem(v), stem = v.k.slice(0, -1);
    const out = new Set([ms + 'る']);
    if (v.grp !== 3) ['う', 'く', 'む', 'る', 'す'].forEach(k => out.add(stem + k));
    if (v.grp === 3) (v.base === 'する' ? ['す', 'しる', 'すむ'] : ['来[き]る', '来[く]う', '来[こ]る']).forEach(x => out.add(x));
    out.delete(v.k);
    return [...out];
  }
  const FORM_LABEL = { dict: 'forme du dictionnaire', masu: 'forme ～ます', neg: 'forme ～ません', past: 'forme ～ました', pastneg: 'forme ～ませんでした', te: 'forme ～て', nai: 'forme ～ない', tai: '～たいです (vouloir)', takunai: '～たくないです (ne pas vouloir)', masenka: '～ませんか (inviter)', masho: '～ましょう (proposer)' };
  function conjQuestion() {
    const v = pick(VERBS);
    const forms = L.conjForms;
    const from = pick(forms.includes('te') || forms.includes('nai') ? ['dict', 'masu'].filter(f => forms.includes(f) || f === 'masu') : forms.includes('past') ? ['dict', 'masu', 'masu'] : ['dict', 'dict', 'masu']);
    const to = pick(forms.filter(f => f !== from && !(from === 'masu' && f === 'dict' && Math.random() < .4)));
    const correct = conj(v, to);
    let wrong;
    if (to === 'dict') wrong = wrongDicts(v);
    else if (to === 'te') wrong = teWrong(v);
    else if (to === 'nai') wrong = naiWrong(v);
    else {
      wrong = wrongStems(v).map(s => s + ENDING[to]);
      const other = { masu: 'past', past: 'masu', neg: 'pastneg', pastneg: 'neg', tai: 'takunai', takunai: 'tai' }[to];
      if (forms.includes(other) && Math.random() < .5) wrong.push(masuStem(v) + ENDING[other]);
      if (to === 'pastneg') wrong.push(masuStem(v) + 'ましたでした', masuStem(v) + 'ませんだった');
    }
    wrong = shuffle([...new Set(wrong)].filter(w => baseOf(w) !== baseOf(correct))).slice(0, 3);
    const opts = shuffle([correct, ...wrong]);
    return {
      prompt: `<span class="jt">${jp(conj(v, from), { click: false })}</span><span class="arrow">→</span><span class="muted">${FORM_LABEL[to]} ?</span>`,
      sub: v.fr + ' · groupe ' + 'I'.repeat(v.grp),
      options: opts.map(o => jp(o, { click: false })),
      answer: opts.indexOf(correct),
      g: L.conjFiche || 'f2'
    };
  }
  function sprintQuestion() {
    const sp = L.exercises.find(e => e.type === 'quiz' && /sprint/.test(e.id));
    const it = pick(sp.items);
    const opts = shuffle(it.o);
    return { prompt: `<span class="jt">${jp(it.q, { click: false, blank: () => '<span class="blank">？</span>' })}</span>`, options: opts.map(o => jp(o, { click: false })), answer: opts.indexOf(it.a), g: it.g };
  }

  /* ================= synthèse vocale ================= */
  let jaVoice = null;
  function loadVoices() {
    try {
      const vs = speechSynthesis.getVoices();
      jaVoice = vs.find(v => /^ja(-|_|$)/i.test(v.lang)) || null;
    } catch (e) { jaVoice = null; }
  }
  try { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; } catch (e) { /* pas de synthèse */ }
  function speak(text, onend) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP'; if (jaVoice) u.voice = jaVoice; u.rate = state.rate;
      if (onend) u.onend = onend;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  /* ================= état ================= */
  const state = {
    lesson: COURSE[store.get('lesson', 8)] ? store.get('lesson', 8) : 8,
    tab: store.get('tab', 'lecon'),
    text: 'kaiwa', showTr: true, mask: '', navOpen: true,
    fiche: '', ex: '', kanji: '',
    vocabFilter: 'all', vocabHide: '',
    furi: store.get('furi', true), scale: store.get('scale', 1),
    rate: 0.85,
    score: store.get('score', { aka: 0, shiro: 0 }),
    names: store.get('names', ['Élève 1', 'Élève 2', 'Élève 3', 'Élève 4', 'Élève 5', 'Élève 6', 'Élève 7', 'Élève 8']),
    theme: store.get('theme', '')
  };
  function setLesson(n) {
    state.lesson = n; store.set('lesson', n);
    L = COURSE[n]; setVerbs();
    state.ex = (L.exercises[0] || {}).id; state.fiche = (L.fiches[0] || {}).id; state.kanji = (L.kanji[0] || {}).k;
    state.text = (L.texts[0] || {}).id; state.mask = ''; state.vocabFilter = 'all';
    ['renshu', 'yomu', 'kaku'].forEach(k => { state['sel_' + k] = null; });
    applyPrefs();
  }
  L = COURSE[state.lesson]; setVerbs();
  state.ex = (L.exercises[0] || {}).id; state.fiche = (L.fiches[0] || {}).id; state.kanji = (L.kanji[0] || {}).k;
  const FW = n => String(n).replace(/\d/g, d => String.fromCharCode(0xFF10 + +d));
  function findFiche(id) {
    if (!id) return null;
    for (const c of [L, ...Object.values(COURSE)]) { const f = c.fiches.find(x => x.id === id); if (f) return f; }
    return null;
  }
  const TABS = [
    ['lecon', '課', 'Leçon'], ['kaiwa', '会話', 'Conversation'], ['goi', '語彙', 'Vocabulaire'], ['renshu', '練習', 'Exercices'],
    ['bunpo', '文法', 'Grammaire'], ['yomu', '読む・話す', 'Lire, parler'], ['kaku', '書く', 'Écrire'], ['kanji', '漢字', 'Kanji'], ['asobi', '遊び', 'Jeux']
  ];

  /* ================= barre du haut ================= */
  function applyPrefs() {
    document.body.classList.toggle('nofuri', !state.furi);
    document.documentElement.style.setProperty('--s', state.scale);
    if (state.theme) document.documentElement.setAttribute('data-theme', state.theme);
    else document.documentElement.removeAttribute('data-theme');
    const R = document.documentElement.style;
    if (L && !isDark()) { R.setProperty('--accent', L.color); R.setProperty('--accent-soft', L.color + '1f'); R.setProperty('--tint', L.bg); R.setProperty('--rei', L.bookNo === 1 ? '#0a94dd' : L.color); }
    else ['--accent', '--accent-soft', '--tint', '--rei'].forEach(p => R.removeProperty(p));
  }
  function renderTop() {
    const top = $('#top'); top.innerHTML = '';
    top.append(
      h('button', { class: 'lesson-pick', onclick: openLessons, 'aria-label': 'Changer de leçon' },
        h('span', { class: 'ka' }, FW(L.n) + '課'), h('span', { class: 'ti', html: rubyize(L.theme) }), h('span', { class: 'fr' }, L.themeFr)),
      h('nav', { class: 'tabs', role: 'tablist' }, TABS.map(([id, j, f]) =>
        h('button', { class: 'tab', role: 'tab', 'aria-selected': String(state.tab === id), onclick: () => go(id) }, h('span', { class: 'j' }, j), h('span', { class: 'f' }, f)))),
      h('div', { class: 'tools' },
        h('button', { class: 'tool', 'aria-pressed': String(state.furi), title: 'Afficher / masquer les furigana', onclick: () => { state.furi = !state.furi; store.set('furi', state.furi); applyPrefs(); renderTop(); } }, h('span', { class: 'jp' }, 'ふりがな')),
        h('button', { class: 'tool', title: 'Texte plus petit', onclick: () => setScale(-0.1) }, 'A−'),
        h('button', { class: 'tool', title: 'Texte plus grand', onclick: () => setScale(0.1) }, 'A+'),
        h('button', { class: 'tool', 'aria-pressed': String(isDark()), title: 'Tableau noir / cahier', onclick: toggleTheme }, h('span', { class: 'jp' }, isDark() ? '黒板' : '紙')),
        h('button', { class: 'tool', 'aria-pressed': String(ink.on), title: 'Annoter au stylet', onclick: () => ink.toggle() }, icon('pen')),
        h('button', { class: 'tool', title: 'Minuteur', onclick: openTimer }, icon('timer')),
        h('button', { class: 'tool', title: 'Élève au hasard', onclick: () => openPicker() }, icon('dice')),
        h('button', { class: 'tool', title: 'Plein écran', onclick: toggleFull }, icon('full')),
        h('div', { class: 'score' },
          h('button', { class: 'aka', onclick: e => scoreMenu('aka', e.currentTarget), 'aria-label': 'Score équipe rouge' }, h('span', { class: 'jp' }, '紅'), h('b', null, String(state.score.aka))),
          h('button', { class: 'shiro', onclick: e => scoreMenu('shiro', e.currentTarget), 'aria-label': 'Score équipe blanche' }, h('span', { class: 'jp' }, '白'), h('b', null, String(state.score.shiro)))))
    );
  }
  function toggleFull() {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch (e) { /* plein écran indisponible */ }
  }
  const isDark = () => state.theme ? state.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  function toggleTheme() { state.theme = isDark() ? 'light' : 'dark'; store.set('theme', state.theme); applyPrefs(); renderTop(); render(); }
  function setScale(d) { state.scale = Math.max(0.7, Math.min(1.8, Math.round((state.scale + d) * 10) / 10)); store.set('scale', state.scale); applyPrefs(); }
  function addScore(team, d) { state.score[team] = Math.max(0, d === 0 ? 0 : state.score[team] + d); store.set('score', state.score); renderTop(); }
  function scoreMenu(team, anchor) {
    closePop();
    const r = anchor.getBoundingClientRect();
    const pop = h('div', { class: 'wpop', style: `top:${r.bottom + 8}px;left:${Math.max(8, Math.min(innerWidth - 300, r.left - 100))}px;width:280px` },
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => { addScore(team, 1); closePop(); } }, '+1'),
        h('button', { class: 'btn', onclick: () => { addScore(team, -1); closePop(); } }, '−1'),
        h('button', { class: 'btn ghost', onclick: () => { addScore(team, 0); closePop(); } }, 'Remettre à 0')),
      h('button', { class: 'btn ghost', onclick: () => { state.score = { aka: 0, shiro: 0 }; store.set('score', state.score); renderTop(); closePop(); } }, 'Nouvelle partie (les deux à 0)'));
    document.body.append(pop); openPopEl = pop;
  }
  function go(tab) { state.tab = tab; store.set('tab', tab); renderTop(); render(); $('#main').scrollTop = 0; }

  /* ================= popup dictionnaire ================= */
  let openPopEl = null, openWordEl = null;
  function closePop() { if (openPopEl) openPopEl.remove(); openPopEl = null; if (openWordEl) openWordEl.classList.remove('on'); openWordEl = null; }
  function showWord(key, el) {
    closePop();
    const e = DIDX.get(key); if (!e) return;
    el.classList.add('on'); openWordEl = el;
    const kids = [
      h('div', { class: 'kj', html: rubyize(e.k) }),
      e.r !== e.base ? h('div', { class: 'rd' }, e.r) : null,
      h('div', { class: 'fr' }, e.fr),
      h('div', { class: 'meta' }, h('span', { class: 'chip book' }, e.c), e.l ? h('span', null, 'vu en leçon ' + e.l) : null, e.grp ? h('span', null, 'groupe ' + 'I'.repeat(e.grp)) : null)
    ];
    if (e.c === 'verbe') kids.push(h('div', { class: 'forms', html: `${rubyize(e.k)} · ${rubyize(conj(e, 'masu'))} · ${rubyize(conj(e, 'neg'))}` }));
    if (e.note) kids.push(h('div', { class: 'muted', html: mixed(e.note) }));
    const row = h('div', { class: 'row' },
      h('button', { class: 'btn', onclick: () => speak(e.r.replace(/[（(].*$/, '').split('／')[0].trim()) }, icon('play'), 'Écouter'));
    const gid = (L.wordFiche && L.wordFiche[e.base]) || e.g;
    const f = findFiche(gid);
    if (f) row.append(h('button', { class: 'btn primary', onclick: () => { closePop(); openFiche(f.id); } }, 'Fiche ' + f.num + (L.fiches.includes(f) ? '' : ' (autre leçon)')));
    kids.push(row);
    const pop = h('div', { class: 'wpop', role: 'dialog' }, ...kids);
    document.body.append(pop);
    const r = el.getBoundingClientRect(), pr = pop.getBoundingClientRect();
    let top = r.bottom + 10; if (top + pr.height > innerHeight - 10) top = Math.max(10, r.top - pr.height - 10);
    pop.style.top = top + 'px';
    pop.style.left = Math.max(10, Math.min(innerWidth - pr.width - 10, r.left + r.width / 2 - pr.width / 2)) + 'px';
    openPopEl = pop;
  }
  document.addEventListener('pointerdown', ev => {
    if (openPopEl && !openPopEl.contains(ev.target) && !ev.target.closest('.w') && !ev.target.closest('.score')) closePop();
  });
  document.addEventListener('click', ev => {
    const w = ev.target.closest('.w');
    if (w && !ink.on) { ev.stopPropagation(); if (openWordEl === w) closePop(); else showWord(w.dataset.k, w); }
  });

  /* ================= overlays ================= */
  function overlay(content, cls = '') {
    const ov = h('div', { class: 'overlay', onclick: e => { if (e.target === ov) ov.remove(); } }, h('div', { class: 'modal ' + cls }, content));
    document.body.append(ov); return ov;
  }
  function modalHead(title, ov) { return h('div', { class: 'modal-head' }, h('h3', null, title), h('button', { class: 'tool', 'aria-label': 'Fermer', onclick: () => ov().remove() }, icon('close'))); }
  function openFiche(id) {
    let ov; const c = h('div');
    c.append(modalHead('Fiche de grammaire', () => ov), ficheView(findFiche(id)));
    ov = overlay(c);
  }
  function openLessons() {
    let ov; const c = h('div', { class: 'fiche' });
    c.append(modalHead('豊か黒板 Yutaka Kokuban · leçons du manuel', () => ov),
      h('p', { class: 'muted' }, 'Les deux manuels débutant : livre I (あいさつ à 7課) et livre II (8課 à 18課).'),
      h('div', { class: 'lesson-list' }, window.LESSONS.map(l =>
        h('button', { disabled: !(l.ready && COURSE[l.n]), 'aria-current': String(l.n === state.lesson), onclick: () => { ov.remove(); setLesson(l.n); renderTop(); render(); } }, h('span', { class: 'n' }, l.n ? l.n + '課' : '—'), h('span', { class: 'j', html: rubyize(l.jp) }), h('span', { class: 'muted' }, l.fr + (l.book === 2 ? ' · livre II' : ''))))));
    ov = overlay(c);
  }

  /* ================= vues ================= */
  function render() {
    closePop();
    const main = $('#main'); main.innerHTML = '';
    main.className = 'main b' + L.bookNo;
    const sec = { renshu: 1, yomu: 1, kaku: 1 }[state.tab] ? () => viewSection(state.tab) : null;
    const v = sec || { lecon: viewLesson, kaiwa: viewKaiwa, goi: viewVocab, bunpo: viewGrammar, kanji: viewKanji, asobi: viewGames }[state.tab] || viewLesson;
    main.append(h('div', { class: 'wrap' }, v()));
  }

  /* ---------- pages du manuel ---------- */
  const pageSrc = n => `pages/p${L.bookNo}-${n}.jpg`;
  const lessonPages = () => { const [a, b] = L.pageRange, [c, d] = L.kanjiPages; const out = []; for (let i = a; i <= b; i++) out.push(i); for (let i = c; i <= d; i++) out.push(i); return out; };
  const SECT_NAME = () => L.bookNo === 1 ? '会話・文法編' : '会話・文法編';
  function pageBtn(n, label) {
    if (!n) return '';
    return h('button', { class: 'btn pagebtn', title: 'Voir la page du manuel', onclick: () => openPages(n) }, icon('book'), label || 'p.' + n);
  }
  function folio(n, extra) {
    if (!n) return '';
    return h('div', { class: 'folio' },
      h('span', { class: 'f1' }, FW(L.n) + '課', h('span', { html: rubyize(L.theme) }), h('span', { class: 'din' }, L.themeFr), extra ? h('span', { class: 'din', style: 'color:var(--muted)' }, extra) : ''),
      h('span', { class: 'f2', onclick: () => openPages(n), title: 'Voir la page du manuel' }, n >= (L.bookNo === 1 ? 136 : 152) ? '読み・書き編' : SECT_NAME(), h('span', null, String(n).padStart(3, '0'))));
  }
  let pvSpread = store.get('spread', true);
  function openPages(n) {
    const list = lessonPages();
    let cur = n;
    const imgs = h('div', { class: 'pv-pages' });
    const lab = h('span', { class: 'lab' });
    const el = h('div', { class: 'pageviewer' },
      h('div', { class: 'pv-bar' },
        lab, h('span', { class: 'spacer' }),
        h('button', { class: 'btn', onclick: () => step(-1) }, '‹ Précédente'),
        h('button', { class: 'btn', onclick: () => step(1) }, 'Suivante ›'),
        h('button', { class: 'btn', onclick: () => { pvSpread = !pvSpread; store.set('spread', pvSpread); draw(); } }, 'Simple / double page'),
        h('button', { class: 'btn', 'aria-pressed': 'false', onclick: () => ink.toggle() }, icon('pen'), 'Annoter'),
        h('button', { class: 'btn primary', onclick: () => { el.remove(); if (ink.on) ink.toggle(); } }, icon('close'), 'Fermer')),
      imgs);
    function shown() {
      if (!pvSpread) return [cur];
      const left = cur % 2 === 0 ? cur : cur - 1;
      return [left, left + 1].filter(p => list.includes(p));
    }
    function draw() {
      const ps = shown();
      imgs.className = 'pv-pages' + (ps.length === 1 ? ' single' : '');
      imgs.innerHTML = '';
      ps.forEach(p => imgs.append(h('img', { src: pageSrc(p), alt: 'Manuel page ' + p })));
      lab.textContent = `${L.book} · p.${ps.join('-')}`;
    }
    function step(d) {
      const ps = shown();
      const target = d > 0 ? ps[ps.length - 1] + 1 : ps[0] - 1;
      const i = list.indexOf(target);
      if (i >= 0) cur = target; else { const j = list.indexOf(d > 0 ? ps[ps.length - 1] : ps[0]) + d; if (list[j]) cur = list[j]; }
      draw();
    }
    document.body.append(el); draw();
  }

  /* ---------- page d'ouverture (構造の鍵) ---------- */
  function viewLesson() {
    const nb = L.exercises.filter(e => e.src === 'book').length, nn = L.exercises.length - nb;
    const nf = L.fiches.filter(f => !f.added).length;
    const nv = lessonWords().length;
    const photo = (window.IMG || {})[L.photo];
    const open = h('section', { class: 'opening' },
      h('div', { class: 'o-main' },
        h('div', { class: 'o-head' },
          h('div', { class: 'sub', html: FW(L.n) + '課　' + jp(L.title, { click: false }) }),
          h('div', { class: 'big' }, h('span', { class: 'kj', html: rubyize(L.theme) }), h('span', { class: 'fr' }, L.themeFr))),
        h('div', { class: 'o-band' },
          h('div', { class: 'lab', html: rubyize('学習目標[がくしゅうもくひょう]') + '<span class="din">Objectif</span>' }),
          h('div', { class: 'jt sm', html: jp(L.objective, { click: false }) }),
          h('div', { class: 'frcap' }, L.objectiveFr)),
        h('div', { class: 'o-struct' },
          h('div', { class: 'row' }, h('span', { class: 'lab', html: rubyize('構造[こうぞう]の鍵[かぎ]') + ' <span class="din">Structures-clés</span>' }), h('span', { class: 'spacer' }), pageBtn(L.pageRange[0])),
          h('div', { class: 'o-grid' }, L.structures.map(s => { const f = findFiche(s.g); return h('div', { class: 'struct-item' },
            h('div', { class: 'pat' }, s.pat),
            f ? h('button', { class: 'btn ghost', onclick: () => openFiche(s.g) }, 'Fiche ' + f.num) : '',
            h('div', { class: 'jt sm', html: '<span class="rei">' + (L.bookNo === 1 ? 'れい' : '例') + '</span> ' + jp(s.ex) })); })))),
      photo ? h('figure', { class: 'o-photo', style: 'margin:0' }, h('img', { src: photo, alt: L.photoCap || '', onclick: () => openImage(photo) }), h('figcaption', { html: rubyize(L.photoCap || '') })) : h('div'));
    const parts = [open];
    if (L.columns && L.columns.length) parts.push(h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:14px' },
      h('div', { class: 'label-box' }, h('span', { class: 'jl' }, 'コラム'), h('span', { class: 'din' }, 'Culture')),
      h('div', { class: 'columns' }, L.columns.map(c => h('button', { class: 'column-card', onclick: () => openPages(c.page) },
        h('span', { class: 't', html: rubyize(c.title) + ' <span class="din" style="font-size:.6em">' + esc(c.fr) + '</span>' }),
        c.img && window.IMG[c.img] ? h('img', { src: window.IMG[c.img], alt: c.fr }) : h('span', { class: 'muted' }, 'Ouvrir la page ' + c.page + ' du manuel'))))));
    parts.push(h('section', { class: 'sheet' },
      h('div', { class: 'eyebrow' }, 'Déroulé de la leçon, dans l’ordre du manuel'),
      h('div', { class: 'games', style: 'margin-top:12px' },
        [['kaiwa', '会話', 'Conversation', 'dialogue, audio, jeu de rôle, 理解'],
          ['goi', '語彙', 'Vocabulaire', nv + ' mots, liste du manuel'],
          ['renshu', '練習', 'Exercices', nb + ' du manuel, ' + nn + ' nouveaux'],
          ['bunpo', '文法', 'Grammaire', nf + ' fiches du manuel'],
          ['yomu', '読む・話す', 'Lire et parler', 'textes et questions'],
          ['kaku', '書く', 'Écrire', 'exercices écrits'],
          ['kanji', '漢字', 'Kanji', L.kanji.length + ' kanji, tracé guidé']].map(([t, j, a, b]) =>
          h('button', { class: 'game-card', onclick: () => go(t) }, h('span', { class: 'jp' }, j), h('b', null, a), h('span', { class: 'muted' }, b))))));
    return parts;
  }

  function figure(name, cap) {
    const src = (window.IMG || {})[name];
    if (!src) return '';
    return h('figure', { class: 'fig' },
      h('img', { src, alt: cap || 'Illustration du manuel', onclick: () => openImage(src) }),
      h('figcaption', { class: 'note' }, (cap ? cap + ' · ' : '') + 'Illustration du manuel · touchez pour agrandir'));
  }
  function openImage(src) {
    const ov = h('div', { class: 'overlay', onclick: () => ov.remove() }, h('img', { src, class: 'bigimg', alt: 'Illustration agrandie' }));
    document.body.append(ov);
  }
  function agendaBox(rows) {
    return h('div', { class: 'agenda' }, rows.map(([d, t]) => h('div', { class: 'ag-row' }, h('span', { class: 'ag-d' }, d), h('span', { class: 'jp', html: rubyize(t) }))));
  }

  /* ---------- textes ---------- */
  let playToken = 0;
  function textSheet(t, isKaiwa) {
    const dlg = h('div', { class: 'dialog' + (state.showTr ? '' : ' hidetr') });
    t.lines.forEach((ln, i) => {
      const [spk, m, fr] = ln;
      const masked = state.mask && spk === state.mask;
      const row = h('div', { class: 'line' + (spk ? '' : ' nosp') + (masked ? ' mask' : ''), 'data-i': i },
        spk ? h('div', { class: 'spk' }, spk) : '',
        h('div', { class: 'jt', html: jp(m), onclick: masked ? e => { if (!e.target.closest('.w')) row.classList.toggle('peek'); } : null }),
        h('button', { class: 'say', 'aria-label': 'Écouter la ligne', html: ICON.play, onclick: () => playLine(i) }),
        h('div', { class: 'tr' }, fr));
      dlg.append(row);
    });
    function playLine(i, chain) {
      const my = ++playToken;
      dlg.querySelectorAll('.line').forEach(l => l.classList.toggle('playing', +l.dataset.i === i));
      speak(kanaLine(t.lines[i][1]), () => {
        if (my !== playToken) return;
        if (chain && i + 1 < t.lines.length) setTimeout(() => playLine(i + 1, true), 350);
        else dlg.querySelectorAll('.line').forEach(l => l.classList.remove('playing'));
      });
    }
    const controls = h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: () => playLine(0, true) }, icon('play'), 'Tout écouter'),
      h('button', { class: 'btn', onclick: () => { state.showTr = !state.showTr; render(); } }, state.showTr ? 'Masquer le français' : 'Afficher le français'),
      t.roles.length ? [h('span', { class: 'muted' }, 'Jeu de rôle, masquer :'),
        ['', ...t.roles].map(r => h('button', { class: 'subtab', 'aria-selected': String(state.mask === r), onclick: () => { state.mask = r; render(); } }, r ? h('span', { class: 'jp' }, r) : 'personne'))] : '',
      h('span', { class: 'spacer' }), pageBtn(t.page));
    const sheet = h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:12px' },
      isKaiwa ? h('div', { class: 'kaiwa-band' }, h('div', { class: 'lab', html: rubyize('会話[かいわ]') + '<span class="din">Conversation</span>' }), h('h2', { html: jp(t.title, { click: false }) }))
        : h('div', { class: 'pill yomu' }, h('span', { class: 'pill-l' }, h('span', { class: 'jl', html: rubyize('読[よ]む・話[はな]す') }), h('span', { class: 'din' }, 'Lire et parler')), h('span', { class: 'pill-r' }, h('span', { class: 'tt', html: jp(t.title || t.label, { click: false }) }), h('span', { class: 'st' }, t.fr))),
      controls, dlg,
      h('p', { class: 'note' }, 'Touchez un mot pour ouvrir le dictionnaire.' + (t.trNote ? ' Traduction proposée : le manuel ne traduit pas ce texte.' : '')),
      folio(t.page));
    return sheet;
  }
  function viewKaiwa() {
    const t = L.texts[0];
    const q = t.questions ? h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:12px' },
      h('div', { class: 'label-box' }, h('span', { class: 'jl', html: rubyize('理解[りかい]') }), h('span', { class: 'din' }, 'Compréhension')),
      revealList(t.questions.map(x => ({ q: x.q, a: x.a }))), folio(t.page + 1)) : '';
    return t.img ? h('div', { class: 'with-img' }, h('div', { class: 'stack' }, textSheet(t, true), q), h('div', { class: 'side' }, figure(t.img))) : [textSheet(t, true), q];
  }

  /* ---------- vocabulaire ---------- */
  const L7_GROUPS = [
    ['all', 'Vocabulaire (p.118)', e => e.l === 7 && e.c !== 'verbe' && e.c !== 'transport' && !['adverbe', 'conjonction'].includes(e.c) && e.base !== 'ジョギング'],
    ['transport', 'のりもの · Transports', e => e.c === 'transport' && e.l === 7],
    ['verbe', '動詞 · Verbes (p.119)', e => e.c === 'verbe' && e.l === 7],
    ['adv', 'Fréquence', e => (['adverbe', 'conjonction', 'temps'].includes(e.c) && e.g === 'f9') || e.base === 'それから'],
    ['extra', 'Genres (p.126-127)', e => (COURSE[7].extraVocab || []).includes(e.base)]
  ];
  function viewVocab() {
    const groups = L.vocabGroups || L7_GROUPS;
    const grp = groups.find(g => g[0] === state.vocabFilter) || groups[0];
    const seenV = new Set(); const list = window.DICT.filter(e => grp[2](e) && !seenV.has(e.base) && seenV.add(e.base));
    if (state.vocabList !== false) list.sort((x, y) => x.r.localeCompare(y.r, 'ja'));
    const hide = state.vocabHide;
    const asList = state.vocabList !== false;
    const say = e => speak(e.r.split('（')[0].split('／')[0]);
    let body;
    if (asList) {
      const kana = e => e.r.replace(/\s*\(.*\)$/, '');
      body = h('table', { class: 'voc' }, list.map(e => {
        const hasK = /[㐀-鿿]/.test(e.base);
        const tr = h('tr', null,
          h('td', { class: 'kana' + (hide === 'jp' ? ' hidcell' : '') }, e.c === 'verbe' ? kana(e) : kana(e)),
          h('td', { class: 'kanji' + (hide === 'jp' ? ' hidcell' : ''), html: hasK ? esc(e.base) + (e.c === 'verbe' ? '<span class="muted" style="font-size:.7em"> → ' + esc(baseOf(conj(e, 'masu'))) + '</span>' : '') : '' }),
          h('td', { class: 'fr' + (hide === 'fr' ? ' hidcell' : '') }, e.fr));
        tr.addEventListener('click', () => { tr.querySelectorAll('.hidcell').forEach(x => x.classList.remove('hidcell')); say(e); });
        return tr;
      }));
    } else {
      body = h('div', { class: 'cards' }, list.map(e => {
        const card = h('button', { class: 'card' + (e.grp ? ' grp' + e.grp : '') },
          h('div', { class: 'kj' + (hide === 'jp' ? ' hid' : ''), html: rubyize(e.k) }),
          e.c === 'verbe' ? h('div', { class: 'kn' + (hide === 'jp' ? ' hid' : ''), html: rubyize(conj(e, 'masu')) }) : '',
          h('div', { class: 'fr' + (hide === 'fr' ? ' hid' : '') }, e.fr));
        card.addEventListener('click', () => { card.querySelectorAll('.hid').forEach(x => x.classList.remove('hid')); say(e); });
        return card;
      }));
    }
    const pic = grp[3] ? figure(grp[3]) : '';
    const sheet = h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:14px' },
      h('div', { class: 'row' }, h('div', { class: 'label-box' }, h('span', { class: 'jl', html: rubyize('語彙[ごい]') }), h('span', { class: 'din' }, 'Vocabulaire')), h('span', { class: 'spacer' }), pageBtn(L.vocabPage || (L.n === 7 ? 118 : L.n === 8 ? 8 : 22))),
      pic && asList ? h('div', { class: 'voc-wrap' }, body, pic) : [pic, body],
      folio(L.vocabPage || (L.n === 7 ? 118 : L.n === 8 ? 8 : 22)));
    return [
      h('div', { class: 'row' },
        h('div', { class: 'subtabs' }, groups.map(([k, lab]) =>
          h('button', { class: 'subtab', 'aria-selected': String(grp[0] === k), onclick: () => { state.vocabFilter = k; render(); } }, lab))),
        h('span', { class: 'spacer' }),
        h('button', { class: 'subtab', 'aria-selected': String(asList), onclick: () => { state.vocabList = true; render(); } }, 'Liste du manuel'),
        h('button', { class: 'subtab', 'aria-selected': String(!asList), onclick: () => { state.vocabList = false; render(); } }, 'Cartes'),
        h('span', { class: 'muted' }, 'Quiz :'),
        [['', 'tout voir'], ['fr', 'cacher le français'], ['jp', 'cacher le japonais']].map(([k, lab]) =>
          h('button', { class: 'subtab', 'aria-selected': String(hide === k), onclick: () => { state.vocabHide = k; render(); } }, lab))),
      list.some(e => e.grp) && !asList ? h('div', { class: 'legend' },
        h('span', null, h('i', { style: 'background:#3f8fd2' }), 'groupe I'), h('span', null, h('i', { style: 'background:#d59a22' }), 'groupe II'), h('span', null, h('i', { style: 'background:var(--aka)' }), 'groupe III (irréguliers)')) : '',
      sheet
    ];
  }

  /* ---------- grammaire ---------- */
  const tbl = (head, rows, first, small) => h('div', { class: 'tablewrap' }, h('table', { class: 'conj' + (small ? ' small' : '') },
    h('tr', null, head.map(x => h('th', null, x))),
    rows.map(r => h('tr', null, r.map((c, i) => h('td', { html: i === 0 && first ? `<span style="font-family:var(--ui);font-size:.7em">${rubyize(c)}</span>` : rubyize(c) }))))));
  function ficheView(f) {
    const owner = Object.values(COURSE).find(c => c.fiches.includes(f)) || L;
    const box = h('div', { class: 'fiche' },
      h('div', { class: 'row' }, h('span', { class: 'num' }, f.num), h('span', { class: 'pat' }, f.title), h('span', { class: 'spacer' }),
        f.added ? h('span', { class: 'chip add' }, 'Ajoutée (absente du chapitre Grammaire)') : owner === L ? pageBtn(f.book, 'Manuel p.' + f.book) : h('span', { class: 'chip book' }, 'Manuel p.' + f.book)),
      h('ul', null, f.body.map(b => h('li', { html: mixed(b) }))));
    const V = k => DIDX.get(k);
    if (f.conj) box.append(tbl(['groupe', 'dictionnaire', '～ます', '～ません', '～ますか'],
      ['飲む', '帰る', '食べる', '見る', 'する', '来る'].map(V).map(v => ['I'.repeat(v.grp), v.k, conj(v, 'masu'), conj(v, 'neg'), conj(v, 'masu') + 'か']), true));
    if (f.past) box.append(tbl(['', 'FORME AFFIRMATIVE', 'FORME NÉGATIVE'], [['PRÉSENT', '～ます', '～ません'], ['PASSÉ', '～ました', '～ませんでした']], true),
      tbl(['groupe', '～ます', '～ません', '～ました', '～ませんでした'],
        ['行く', '帰る', '起きる', '見る', 'する', '来る'].map(V).map(v => ['I'.repeat(v.grp), conj(v, 'masu'), conj(v, 'neg'), conj(v, 'past'), conj(v, 'pastneg')]), true));
    if (f.clock) {
      box.append(tbl(['heure', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], [['～時', ...HOURS.slice(1)]], true, true));
      box.append(tbl(['minutes', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], [['～分', ...MIN_OK.slice(1)]], true, true));
      box.append(h('p', { class: 'note' }, '8分 : はっぷん ou はちふん. 20分 : にじゅっぷん. 30分 : さんじゅっぷん ou はん (半).'));
    }
    if (f.aruiru) box.append(h('div', { class: 'aruiru' },
      h('div', null, h('span', { class: 'jp big' }, 'あります'), h('span', { class: 'muted' }, 'OBJET が … objets, plantes, bâtiments, événements, ce qu’on a')),
      h('div', null, h('span', { class: 'jp big' }, 'います'), h('span', { class: 'muted' }, 'PERSONNE が / ANIMAL が … tout ce qui bouge seul'))));
    if (f.indef) box.append(tbl(['', 'INTERROGATIF + か', 'INTERROGATIF + も + NÉGATION'],
      [['何[なに]', '何[なに]か · quelque chose', '何[なに]も · rien'], ['だれ', 'だれか · quelqu’un', 'だれも · personne'], ['どこ', 'どこか（へ） · quelque part', 'どこ（へ）も · nulle part']]));
    if (f.counters) box.append(tbl(['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], Object.values(COUNTERS).map(c => [c.label + ' · ' + c.what, ...c.r]), true, true));
    if (f.positions) box.append(h('div', { class: 'row', html: ['上[うえ]', '下[した]', '中[なか]', '外[そと]', '前[まえ]', '後[うし]ろ', '右[みぎ]', '左[ひだり]', 'となり', 'あいだ'].map(p => `<span class="chip book jt sm" style="padding:0 14px">${rubyize(p)}</span>`).join('') }));
    if (f.freq) box.append(h('div', { class: 'freqscale' },
      [['毎日[まいにち]', 'tous les jours'], ['よく', 'souvent'], ['ときどき', 'de temps en temps'], ['あまり', 'pas très souvent', 1], ['ぜんぜん', 'jamais', 1]].map(([j, f2, n]) =>
        h('div', { class: n ? 'neg' : '' }, h('span', { class: 'jp', html: rubyize(j) }), f2, n ? h('div', { class: 'note' }, '+ ～ません') : ''))));
    if (f.ex) box.append(h('div', { class: 'exbox' }, f.ex.map(([m, fr]) => [h('div', { class: 'jt sm', html: jp(m) }), h('div', { class: 'tr' }, fr)])));
    if (f.img && owner === L) box.append(figure(f.img));
    if (f.warn) box.append(h('div', { class: 'warn', html: mixed(f.warn) }));
    const related = owner.exercises.filter(e => e.g === f.id);
    if (related.length && owner === L) box.append(h('div', { class: 'row' }, h('span', { class: 'muted' }, 'S’exercer :'),
      related.map(e => h('button', { class: 'btn', onclick: () => { document.querySelectorAll('.overlay').forEach(o => o.remove()); state.ex = e.id; state['sel_' + (e.sec || 'renshu')] = e.id; go(e.sec || 'renshu'); } }, e.title))));
    if (owner !== L) box.append(h('p', { class: 'note' }, 'Fiche de la leçon ' + owner.n + '.'));
    return box;
  }
  function viewGrammar() {
    const f = L.fiches.find(x => x.id === state.fiche) || L.fiches[0];
    return h('div', { class: 'split' },
      h('nav', { class: 'sheet list' }, L.fiches.map(x =>
        h('button', { 'aria-current': String(x.id === f.id), onclick: () => { state.fiche = x.id; render(); } },
          h('span', { class: 't jp' }, x.num + ' ' + x.title),
          h('span', { class: 's' }, x.added ? 'ajoutée' : 'manuel p.' + x.book)))),
      h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:12px' },
        h('div', { class: 'pill' }, h('span', { class: 'pill-l' }, h('span', { class: 'jl', html: rubyize('文法[ぶんぽう]') }), h('span', { class: 'din' }, 'Grammaire')), h('span', { class: 'pill-r' }, h('span', { class: 'tt' }, f.num + ' ' + f.title))),
        ficheView(f), folio(f.added ? 0 : f.book)));
  }

  /* ---------- 練習 / 読む・話す / 書く ---------- */
  const SECTIONS = {
    renshu: ['練習[れんしゅう]', 'Exercice'],
    yomu: ['読[よ]む・話[はな]す', 'Lire et parler'],
    kaku: ['書[か]く', 'Écrire'],
    kanji: ['読[よ]みましょう', 'Lisons !']
  };
  function viewSection(sec) {
    const items = [];
    if (sec === 'yomu') L.texts.slice(1).forEach(t => items.push({ kind: 'text', id: 't:' + t.id, t }));
    L.exercises.filter(e => (e.sec || 'renshu') === sec).forEach(e => items.push({ kind: 'ex', id: e.id, e }));
    if (!items.length) return h('section', { class: 'sheet' }, h('p', { class: 'muted' }, 'Pas de contenu pour cette rubrique dans cette leçon.'));
    const key = 'sel_' + sec;
    const cur = items.find(x => x.id === state[key]) || (sec === 'renshu' && items.find(x => x.id === state.ex)) || items[0];
    state[key] = cur.id; if (cur.kind === 'ex') state.ex = cur.id;
    const btn = x => h('button', { 'aria-current': String(x.id === cur.id), onclick: () => { state[key] = x.id; const n = document.querySelector('.split > nav'); const sc = n ? n.scrollTop : 0; render(); const n2 = document.querySelector('.split > nav'); if (n2) n2.scrollTop = sc; $('#main').scrollTop = 0; } },
      h('span', { class: 't', html: x.kind === 'text' ? rubyize(x.t.label) : esc(x.e.title) }),
      h('span', { class: 's' }, x.kind === 'text' ? 'texte · p.' + x.t.page : (x.e.src === 'book' ? 'p.' + x.e.page : 'nouveau') + ' · ' + TYPE_LABEL[x.e.type]));
    const book = items.filter(x => x.kind === 'text' || x.e.src === 'book'), nw = items.filter(x => x.kind === 'ex' && x.e.src === 'new');
    const nav = h('nav', { class: 'sheet list' }, h('h4', null, 'Du manuel'), book.map(btn), nw.length ? [h('h4', null, 'Nouveaux'), nw.map(btn)] : '');
    const content = cur.kind === 'text'
      ? (cur.t.img ? h('div', { class: 'with-img' }, textSheet(cur.t), h('div', { class: 'side' }, figure(cur.t.img))) : textSheet(cur.t))
      : h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:16px;min-width:0' }, exerciseView(cur.e, sec));
    return h('div', { class: 'split' + (state.navOpen ? '' : ' closed') }, nav, h('div', { class: 'stack' }, content));
  }
  const TYPE_LABEL = { reveal: 'à l’oral', fill: 'compléter', match: 'relier', intrus: 'intrus', quiz: 'QCM', order: 'remettre en ordre', conj: 'QCM généré', gen: 'QCM généré', table: 'tableau' };

  function exerciseView(ex, sec = 'renshu') {
    const body = h('div', { style: 'display:flex;flex-direction:column;gap:14px;min-width:0' });
    const tools = h('div', { class: 'row' });
    const f = findFiche(ex.g);
    const [sj, sf] = SECTIONS[sec] || SECTIONS.renshu;
    const head = h('div', { class: 'ex-head' },
      h('button', { class: 'btn ghost', title: 'Afficher / masquer la liste', onclick: () => { state.navOpen = !state.navOpen; render(); } }, state.navOpen ? '◀' : '▶'),
      h('div', { class: 'pill' + (ex.src === 'new' ? ' new' : '') + (sec === 'kaku' ? ' kaku' : '') + (sec === 'yomu' ? ' yomu' : '') },
        h('span', { class: 'pill-l' }, h('span', { class: 'jl', html: ex.src === 'new' ? rubyize('新[あたら]しい') : rubyize(sj) }), h('span', { class: 'din' }, ex.src === 'new' ? 'Nouveau' : sf)),
        h('span', { class: 'pill-r' }, h('span', { class: 'tt', html: mixed(ex.title) }), ex.st ? h('span', { class: 'st' }, ex.st) : '')));
    const bar = h('div', { class: 'row' }, h('p', { class: 'muted', style: 'flex:1;min-width:16em', html: mixed(ex.lead) }), tools,
      f ? h('button', { class: 'btn', onclick: () => openFiche(f.id) }, 'Fiche ' + f.num) : '', ex.src === 'book' ? pageBtn(ex.page) : '');
    const builders = { reveal: exReveal, fill: exFill, match: exMatch, intrus: exIntrus, quiz: exQuiz, order: exOrder, conj: exConj, gen: exGen, table: exTable };
    builders[ex.type](ex, body, tools);
    const side = ex.img ? figure(ex.img) : ex.agenda ? agendaBox(ex.agenda) : null;
    return [head, bar, side ? h('div', { class: 'with-img' }, body, h('div', { class: 'side' }, side)) : body, ex.note ? h('p', { class: 'note' }, ex.note) : '', ex.src === 'book' ? folio(ex.page) : ''];
  }

  function revealList(items, tools, opts = {}) {
    const wrap = h('div', { class: 'items' });
    const buttons = [];
    items.forEach((it, i) => {
      const mk = () => {
        const b = h('button', { class: 'reveal', 'aria-label': 'Révéler la réponse' }, h('span', { class: 'q' }, it.open ? 'exemple' : 'réponse'));
        b.addEventListener('click', ev => {
          if (ev.target.closest('.w')) return;
          const shown = b.classList.toggle('shown');
          b.innerHTML = shown ? jp(it.a) : '<span class="q">' + (it.open ? 'exemple' : 'réponse') + '</span>';
          if (shown) speak(kanaLine(it.a));
        });
        buttons.push(b); return b;
      };
      const row = h('div', { class: 'item' + (it.ex ? ' isex' : '') }, h('span', { class: 'n' }, it.ex ? h('span', { class: 'ex-tag' }, 'れい') : (i + 1 - (items[0].ex ? 1 : 0)) + ')'));
      const cell = h('div', { class: 'jt' + (opts.plain ? ' plain' : '') });
      const toks = it.q.split(' '), bi = toks.indexOf('＿');
      const showEx = b => { b.classList.add('shown'); b.innerHTML = jp(it.a); };
      if (bi >= 0) {
        cell.innerHTML = jp(toks.slice(0, bi).join(' '));
        const b = mk(); cell.append(b);
        cell.insertAdjacentHTML('beforeend', jp(toks.slice(bi + 1).join(' ')));
        if (it.ex) { buttons.pop(); showEx(b); }
      } else {
        cell.innerHTML = jp(it.q);
        const b = mk();
        cell.append(h('span', { class: 'arrow' }, ' → '), b);
        if (it.ex) { buttons.pop(); showEx(b); }
      }
      row.append(cell); wrap.append(row);
    });
    if (tools) tools.append(
      h('button', { class: 'btn', onclick: () => { const hidden = buttons.filter(b => !b.classList.contains('shown')); if (!hidden.length) return; const b = hidden[0]; const it = b.closest('.item'); wrap.querySelectorAll('.item').forEach(x => x.classList.remove('hl')); it.classList.add('hl'); it.scrollIntoView({ block: 'center', behavior: 'smooth' }); openPicker(true); } }, icon('dice'), 'Interroger'),
      h('button', { class: 'btn', onclick: () => { const map = items.filter(it => !it.ex); buttons.forEach((b, i) => { if (!b.classList.contains('shown')) { b.classList.add('shown'); b.innerHTML = jp(map[i].a); } }); } }, 'Tout révéler'),
      h('button', { class: 'btn ghost', onclick: () => render() }, 'Tout cacher'));
    return wrap;
  }
  function exReveal(ex, body, tools) { body.append(revealList(ex.items, tools, { plain: ex.plainQ })); }

  function exFill(ex, body, tools) {
    let sel = null;
    const slots = [];
    const wrap = h('div', { class: 'items' });
    ex.items.forEach((it, i) => {
      const cell = h('div', { class: 'jt' });
      cell.innerHTML = jp(it.q, { blank: j => `<button class="slot" data-i="${i}" data-j="${j}">　</button>` });
      cell.querySelectorAll('.slot').forEach(s => { slots.push(s); s.addEventListener('click', () => { if (s.classList.contains('ok')) return; slots.forEach(x => x.classList.remove('sel')); s.classList.add('sel'); sel = s; }); });
      wrap.append(h('div', { class: 'item' }, h('span', { class: 'n' }, (i + 1) + ')'), cell));
    });
    const fb = h('div', { class: 'feedback' });
    const bar = h('div', { class: 'choices', style: 'position:sticky;bottom:0;background:var(--sheet);padding:10px 0;border-top:1px solid var(--line)' },
      ex.options.map(o => h('button', { class: 'choice', onclick: () => place(o) }, o)));
    function place(o) {
      if (!sel) { sel = slots.find(s => !s.classList.contains('ok')); if (!sel) return; sel.classList.add('sel'); }
      const ok = ex.items[sel.dataset.i].a[sel.dataset.j];
      sel.textContent = o;
      sel.classList.remove('bad', 'ok'); void sel.offsetWidth;
      if (ok.includes(o)) {
        sel.classList.add('ok'); sel.classList.remove('sel');
        fb.className = 'feedback ok'; fb.textContent = ok.length > 1 ? `正解！ (${ok.join(' ou ')} possibles)` : '正解！';
        sel = slots.find(s => !s.classList.contains('ok')) || null; if (sel) sel.classList.add('sel');
        if (!sel) fb.textContent = 'よくできました！ Tout est juste.';
      } else { sel.classList.add('bad'); fb.className = 'feedback bad'; fb.textContent = 'Pas cette particule. Réessayez.'; }
    }
    sel = slots[0]; sel.classList.add('sel');
    tools.append(h('button', { class: 'btn', onclick: () => slots.forEach(s => { const a = ex.items[s.dataset.i].a[s.dataset.j]; s.textContent = a.join('／'); s.classList.remove('bad', 'sel'); s.classList.add('ok'); }) }, 'Tout révéler'),
      h('button', { class: 'btn ghost', onclick: render }, 'Recommencer'));
    body.append(wrap, fb, bar);
  }

  function exMatch(ex, body, tools) {
    const left = ex.pairs.map((p, i) => ({ t: p[0], i })), right = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
    let selL = null; const found = h('div', { class: 'found' });
    const fs = ex.big ? 'font-size:calc(var(--jp-size)*1.3)' : '';
    const colL = h('div', { class: 'col' }, left.map(x => { const b = h('button', { class: 'choice', style: fs, onclick: () => { if (b.disabled) return; colL.querySelectorAll('.choice').forEach(c => c.classList.remove('ok')); b.classList.add('ok'); selL = { x, b }; } }, x.t); return b; }));
    const colR = h('div', { class: 'col' }, right.map(x => { const b = h('button', { class: 'choice', onclick: () => {
      if (!selL || b.disabled) return;
      if (selL.x.i === x.i) {
        found.append(h('span', null, ex.big ? selL.x.t + '・' + x.t : selL.x.t + x.t));
        speak(ex.big ? x.t : selL.x.t + x.t);
        selL.b.style.visibility = 'hidden'; b.style.visibility = 'hidden'; selL.b.disabled = b.disabled = true; selL = null;
        if (found.children.length === ex.pairs.length) found.append(h('b', { class: 'ok-t' }, 'よくできました！'));
      } else { b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); }
    } }, x.t); return b; }));
    tools.append(h('button', { class: 'btn ghost', onclick: render }, 'Recommencer'));
    body.append(h('div', { class: 'match' }, colL, colR), found);
  }

  function exIntrus(ex, body, tools) {
    const wrap = h('div', { class: 'items' });
    ex.items.forEach((it, i) => {
      const why = h('div', { class: 'note' });
      const row = h('div', { class: 'intrus' }, it.words.map((w, j) => {
        const b = h('button', { class: 'choice', onclick: () => {
          b.classList.remove('bad'); void b.offsetWidth;
          if (j === it.a) { b.classList.add('ok'); why.textContent = it.why; speak(w); } else b.classList.add('bad');
        } }, w); return b;
      }));
      wrap.append(h('div', { class: 'item' }, h('span', { class: 'n' }, (i + 1) + ')'), h('div', null, row, why)));
    });
    tools.append(h('button', { class: 'btn ghost', onclick: render }, 'Recommencer'));
    body.append(wrap);
  }

  /* moteur de QCM générique : next() -> {prompt, options, answer, why, g, sub} */
  function quizRunner(body, tools, next, total) {
    let n = 0, good = 0, firstTry = true, cur = null;
    const prog = h('span', { class: 'progress' });
    const area = h('div', { class: 'bigq' });
    tools.append(prog);
    function show() {
      if (total && n >= total) {
        area.innerHTML = '';
        area.append(h('h2', null, `${good} / ${total} du premier coup`), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => { n = 0; good = 0; show(); } }, 'Recommencer')));
        prog.textContent = ''; return;
      }
      cur = next(n); firstTry = true;
      prog.textContent = total ? `${n + 1} / ${total} · ${good} ✓` : `${good} ✓ / ${n}`;
      const fb = h('div', { class: 'feedback' });
      const nextBtn = h('button', { class: 'btn primary', hidden: true, onclick: () => { n++; show(); } }, 'Suivant');
      const ficheBtn = findFiche(cur.g) ? h('button', { class: 'btn ghost', onclick: () => openFiche(cur.g) }, 'Fiche ' + findFiche(cur.g).num) : null;
      const opts = h('div', { class: 'choices' }, cur.options.map((o, i) => {
        const b = h('button', { class: 'choice', html: o, onclick: () => {
          if (!nextBtn.hidden) return;
          b.classList.remove('bad'); void b.offsetWidth;
          if (i === cur.answer) {
            b.classList.add('ok'); if (firstTry) good++;
            fb.className = 'feedback ok'; fb.innerHTML = '正解！' + (cur.why ? ' ' + esc(cur.why) : '');
            nextBtn.hidden = false;
            prog.textContent = total ? `${n + 1} / ${total} · ${good} ✓` : `${good} ✓ / ${n + 1}`;
          } else { firstTry = false; b.classList.add('bad'); fb.className = 'feedback bad'; fb.textContent = 'Non. Réessayez.'; }
        } }); return b;
      }));
      area.innerHTML = '';
      area.append(h('div', { html: cur.prompt }), cur.sub ? (cur.subJp ? h('div', { class: 'jt', html: rubyize(cur.sub) }) : h('p', { class: 'muted' }, cur.sub)) : '', h('div', { style: 'height:16px' }), opts, fb, h('div', { class: 'row' }, nextBtn, ficheBtn || ''));
    }
    body.append(area); show();
  }
  function exQuiz(ex, body, tools) {
    const items = ex.shuffle ? shuffle(ex.items) : ex.items;
    quizRunner(body, tools, n => {
      const it = items[n], opts = shuffle(it.o);
      return { prompt: `<span class="jt">${jp(it.q, { blank: () => '<span class="blank">？</span>' })}</span>`, options: opts.map(o => jp(o, { click: false })), answer: opts.indexOf(it.a), why: it.why, g: it.g || ex.g };
    }, items.length);
  }
  function exConj(ex, body, tools) { quizRunner(body, tools, () => conjQuestion(), 0); }

  function exOrder(ex, body, tools) {
    let n = 0;
    const prog = h('span', { class: 'progress' }); tools.append(prog);
    const area = h('div', { style: 'display:flex;flex-direction:column;gap:18px' });
    function show() {
      const it = ex.items[n]; prog.textContent = `${n + 1} / ${ex.items.length}`;
      const placed = [];
      const line = h('div', { class: 'order-line' });
      const fb = h('div', { class: 'feedback' });
      const order = shuffle(it.c.map((c, i) => i));
      const tiles = h('div', { class: 'tiles' }, order.map(i => { const t = h('button', { class: 'tile', html: rubyize(it.c[i]), onclick: () => { if (t.classList.contains('used')) return; t.classList.add('used'); placed.push(i); draw(); } }); t.dataset.i = i; return t; }));
      function draw() {
        line.innerHTML = ''; line.className = 'order-line'; fb.textContent = '';
        placed.forEach((i, k) => line.append(h('button', { class: 'tile', html: rubyize(it.c[i]), onclick: () => { placed.splice(k, 1); tiles.querySelector(`[data-i="${i}"]`).classList.remove('used'); draw(); } })));
        if (placed.length === it.c.length) {
          if (it.ok.some(o => o.join() === placed.join())) { line.classList.add('ok'); fb.className = 'feedback ok'; fb.textContent = '正解！ ' + it.fr; speak(it.c.map(kanaOf).join('')); nextB.hidden = n + 1 >= ex.items.length; }
          else { line.classList.add('bad'); fb.className = 'feedback bad'; fb.textContent = 'Pas dans cet ordre. Touchez un morceau pour le retirer.'; }
        }
      }
      const nextB = h('button', { class: 'btn primary', hidden: true, onclick: () => { n++; show(); } }, 'Phrase suivante');
      area.innerHTML = ''; area.append(line, tiles, fb, h('div', { class: 'row' }, nextB, h('button', { class: 'btn ghost', onclick: () => { line.innerHTML = it.c.map(rubyize).join(' '); line.className = 'order-line ok'; fb.textContent = it.fr; nextB.hidden = n + 1 >= ex.items.length; } }, 'Montrer la solution')));
    }
    body.append(area); show();
  }

  /* ---------- générateurs (horloge, あります/います, auxiliaires, scène) ---------- */
  const HOURS = ['', 'いちじ', 'にじ', 'さんじ', 'よじ', 'ごじ', 'ろくじ', 'しちじ', 'はちじ', 'くじ', 'じゅうじ', 'じゅういちじ', 'じゅうにじ'];
  const HOUR_BAD = { 4: 'よんじ', 9: 'きゅうじ', 1: 'いっじ' };
  const MIN_OK = ['', 'いっぷん', 'にふん', 'さんぷん', 'よんぷん', 'ごふん', 'ろっぷん', 'ななふん', 'はっぷん', 'きゅうふん', 'じゅっぷん'];
  const MIN_BAD = ['', 'いちふん', 'にぷん', 'さんふん', 'よんふん', 'ごぷん', 'ろくふん', 'ななぷん', 'はちぷん', 'きゅうぷん', 'じゅうふん'];
  const TENS = ['', 'じゅう', 'にじゅう', 'さんじゅう', 'よんじゅう', 'ごじゅう'];
  function minReading(m, bad) {
    if (m === 0) return '';
    if (m === 30 && !bad) return 'はん';
    const t = Math.floor(m / 10), u = m % 10, tbl = bad ? MIN_BAD : MIN_OK;
    if (u === 0) return (t === 1 ? '' : TENS[t].replace('じゅう', '')) + tbl[10];
    return TENS[t] + tbl[u];
  }
  const timeReading = (hh, m, badH, badM) => (badH ? HOUR_BAD[hh] : HOURS[hh]) + minReading(m, badM) + 'です';
  function clockSVG(hh, m) {
    const ha = ((hh % 12) + m / 60) * 30, ma = m * 6;
    const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<line x1="${50 + 40 * Math.sin(a)}" y1="${50 - 40 * Math.cos(a)}" x2="${50 + 45 * Math.sin(a)}" y2="${50 - 45 * Math.cos(a)}" stroke="var(--ink)" stroke-width="${i % 3 ? 1.2 : 2.6}"/>`; }).join('');
    return `<svg class="clock" viewBox="0 0 100 100" role="img" aria-label="horloge"><circle cx="50" cy="50" r="48" fill="var(--sheet)" stroke="var(--ink)" stroke-width="2.5"/>${ticks}` +
      `<line x1="50" y1="50" x2="50" y2="25" stroke="var(--ink)" stroke-width="4.5" stroke-linecap="round" transform="rotate(${ha} 50 50)"/>` +
      `<line x1="50" y1="50" x2="50" y2="12" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" transform="rotate(${ma} 50 50)"/><circle cx="50" cy="50" r="3" fill="var(--ink)"/></svg>`;
  }
  function clockQuestion() {
    const hh = 1 + Math.floor(Math.random() * 12);
    const m = pick([0, 0, 5, 10, 15, 20, 30, 30, 40, 45, 50, 1, 3, 4, 6, 8, 13, 24, 36, 9, 10, 20]);
    const correct = timeReading(hh, m);
    const opts = new Set([correct]);
    if (HOUR_BAD[hh]) opts.add(timeReading(hh, m, true));
    if (m && m !== 30) opts.add(timeReading(hh, m, false, true));
    if (m === 30) opts.add(HOURS[hh] + 'さんぷんです');
    const swapH = Math.round(m / 5) || 12, swapM = (hh % 12) * 5;
    if (swapH !== hh || swapM !== m) opts.add(timeReading(swapH, swapM));
    while (opts.size < 4) opts.add(timeReading(1 + ((hh + Math.floor(Math.random() * 11)) % 12), m));
    const list = shuffle([...opts].slice(0, 4));
    if (!list.includes(correct)) list[0] = correct;
    const o = shuffle(list);
    return { prompt: `<div class="clock-q">${clockSVG(hh, m)}<span class="digital">${hh}:${String(m).padStart(2, '0')}</span></div>`, sub: '今[いま] 、 何時[なんじ] です か 。'.replace(/ /g, ''), subJp: true, options: o.map(x => esc(x)), answer: o.indexOf(correct), g: '9-H' };
  }

  const ARU = ['鳥居[とりい]', 'ポスト', '電話[でんわ]', 'ベッド', 'テレビ', '神社[じんじゃ]', 'コンビニ', 'ケーキ', '本[ほん]', 'スーツケース', '金魚[きんぎょ]ばち'];
  const IRU = ['鹿[しか]', '犬[いぬ]', 'ねこ', '金魚[きんぎょ]', '先生[せんせい]', '男[おとこ]の子[こ]', '女[おんな]の子[こ]', '鳥[とり]', '学生[がくせい]', 'ニコラ さん'];
  const PLACES = ['公園[こうえん]', '島[しま]', '教室[きょうしつ]', 'あそこ', 'うち', '駅[えき] の 前[まえ]', 'テーブル の 上[うえ]', 'はこ の 中[なか]', 'へや'];
  const EVENTS = [['月曜日[げつようび] に 　 テスト が', 'aru'], ['今晩[こんばん] 　 パーティー が', 'aru'], ['今週末[こんしゅうまつ] 　 時間[じかん] が', 'aru'], ['水曜日[すいようび] に 　 コンサート が', 'aru']];
  function aruiruQuestion() {
    let q, isAru;
    if (Math.random() < .18) { const [e] = pick(EVENTS); q = e; isAru = true; }
    else { isAru = Math.random() < .5; q = pick(PLACES) + ' に 　 ' + pick(isAru ? ARU : IRU) + ' が'; }
    const o = shuffle(['あります=ある', 'います=いる']);
    return { prompt: `<span class="jt">${jp(q + ' 　 ＿ 。', { click: false, blank: () => '<span class="blank">？</span>' })}</span>`, options: o.map(x => jp(x, { click: false })), answer: o.indexOf(isAru ? 'あります=ある' : 'います=いる'), why: isAru ? 'Chose ou événement : あります.' : 'Être vivant : います.', g: '8-1' };
  }

  const NUM = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう', 'じゅう'];
  const NUMS = ['', 'いっ', 'に', 'さん', 'よん', 'ご', 'ろっ', 'なな', 'はっ', 'きゅう', 'じゅっ'];
  const COUNTERS = {
    hiki: { label: '～ひき', what: 'petits animaux', v: ['ひき', 'びき', 'ぴき'], objs: [['ねこ', 'いる'], ['犬[いぬ]', 'いる'], ['金魚[きんぎょ]', 'いる']], r: ['いっぴき', 'にひき', 'さんびき', 'よんひき', 'ごひき', 'ろっぴき', 'ななひき', 'はっぴき', 'きゅうひき', 'じゅっぴき'] },
    hon: { label: '～本[ほん]', what: 'objets longs', v: ['ほん', 'ぼん', 'ぽん'], objs: [['えんぴつ', 'ある'], ['ワイン', 'ある']], r: ['いっぽん', 'にほん', 'さんぼん', 'よんほん', 'ごほん', 'ろっぽん', 'ななほん', 'はっぽん', 'きゅうほん', 'じゅっぽん'] },
    mai: { label: '～まい', what: 'objets plats', v: ['まい'], objs: [['ポスター', 'ある'], ['おさら', 'ある']], r: ['いちまい', 'にまい', 'さんまい', 'よんまい', 'ごまい', 'ろくまい', 'ななまい', 'はちまい', 'きゅうまい', 'じゅうまい'] },
    satsu: { label: '～さつ', what: 'livres, cahiers', v: ['さつ'], objs: [['本[ほん]', 'ある'], ['ノート', 'ある']], r: ['いっさつ', 'にさつ', 'さんさつ', 'よんさつ', 'ごさつ', 'ろくさつ', 'ななさつ', 'はっさつ', 'きゅうさつ', 'じゅっさつ'] },
    dai: { label: '～台[だい]', what: 'machines, véhicules', v: ['だい'], objs: [['テレビ', 'ある'], ['車[くるま]', 'ある'], ['自転車[じてんしゃ]', 'ある']], r: ['いちだい', 'にだい', 'さんだい', 'よんだい', 'ごだい', 'ろくだい', 'ななだい', 'はちだい', 'きゅうだい', 'じゅうだい'] },
    nin: { label: '～人[にん]', what: 'personnes', v: ['にん'], objs: [['学生[がくせい]', 'いる'], ['先生[せんせい]', 'いる']], r: ['ひとり', 'ふたり', 'さんにん', 'よにん', 'ごにん', 'ろくにん', 'ななにん', 'はちにん', 'きゅうにん', 'じゅうにん'] },
    soku: { label: '～そく', what: 'paires (chaussettes…)', v: ['そく', 'ぞく'], objs: [['くつした', 'ある']], r: ['いっそく', 'にそく', 'さんぞく', 'よんそく', 'ごそく', 'ろくそく', 'ななそく', 'はっそく', 'きゅうそく', 'じゅっそく'] },
    tsu: { label: '～つ', what: 'objets en général', v: ['つ'], objs: [['みかん', 'ある'], ['はこ', 'ある']], r: ['ひとつ', 'ふたつ', 'みっつ', 'よっつ', 'いつつ', 'むっつ', 'ななつ', 'やっつ', 'ここのつ', 'とお'] }
  };
  const CLABEL = { hiki: 'ひき', hon: '本', mai: 'まい', satsu: 'さつ', dai: '台', nin: '人', soku: 'そく', tsu: 'つ' };
  function counterQuestion() {
    const key = pick(Object.keys(COUNTERS)), c = COUNTERS[key];
    const n = pick([1, 1, 2, 3, 3, 4, 6, 6, 8, 8, 10, 5, 7, 9]);
    const [obj, verb] = pick(c.objs);
    const correct = c.r[n - 1];
    const wrong = new Set();
    c.v.forEach(v => { wrong.add(NUM[n] + v); wrong.add(NUMS[n] + v); });
    if (key === 'nin') { wrong.add(NUM[n] + 'にん'); wrong.add(n === 4 ? 'よんにん' : n === 1 ? 'ひとにん' : 'ににん'); }
    if (key === 'tsu') { wrong.add(NUM[n] + 'つ'); wrong.add(NUM[n] + 'こ'); }
    wrong.delete(correct);
    const pool = shuffle([...wrong]).slice(0, 2);
    const other = shuffle(Object.entries(COUNTERS).filter(([k2]) => k2 !== key).map(([, c2]) => c2.r[n - 1]).filter(x => x !== correct && !pool.includes(x)));
    while (pool.length < 3 && other.length) pool.push(other.pop());
    const o = shuffle([correct, ...pool]);
    const m = `${obj} が 　 ${FW(n)}${CLABEL[key]} 　 ${verb === 'ある' ? 'あります=ある' : 'います=いる'} 。`;
    return { prompt: `<span class="jt">${jp(m, { click: false })}</span>`, sub: `Comment se lit « ${FW(n)}${CLABEL[key]} » ?`, options: o.map(x => esc(x)), answer: o.indexOf(correct), why: c.label + ' : ' + c.what, g: '8-3' };
  }

  const SCENE_SUBJ = [['🐱', 'ねこ', 'いる'], ['🐶', '犬[いぬ]', 'いる'], ['🐦', '鳥[とり]', 'いる'], ['⚽', 'ボール', 'ある'], ['📕', '本[ほん]', 'ある'], ['🎂', 'ケーキ', 'ある']];
  const SCENE_POS = { 上: ['上[うえ]', 200, 112, 46], 下: ['下[した]', 200, 205, 46], 右: ['右[みぎ]', 335, 212, 46], 左: ['左[ひだり]', 65, 212, 46], 前: ['前[まえ]', 200, 262, 64], 後: ['後[うし]ろ', 200, 148, 38] };
  function sceneQuestion() {
    const [emo, name, verb] = pick(SCENE_SUBJ);
    const pk = pick(Object.keys(SCENE_POS)), [, x, y, size] = SCENE_POS[pk];
    const V = verb === 'ある' ? 'あります=ある' : 'います=いる', W = verb === 'ある' ? 'います=いる' : 'あります=ある';
    const sent = (p, v) => `テーブル の 　 ${SCENE_POS[p][0]} に 　 ${v} 。`;
    const others = shuffle(Object.keys(SCENE_POS).filter(p => p !== pk)).slice(0, 2);
    const opts = shuffle([sent(pk, V), ...others.map(p => sent(p, V)), sent(pk, W)]);
    const emoji = `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle"${pk === '後' ? ' opacity=".8"' : ''}>${emo}</text>`;
    const table = `<rect x="110" y="120" width="180" height="14" rx="3" fill="var(--accent)"/><rect x="122" y="134" width="10" height="84" fill="var(--accent)"/><rect x="268" y="134" width="10" height="84" fill="var(--accent)"/>`;
    const svg = `<svg class="scene" viewBox="0 0 400 280" role="img" aria-label="scène"><rect x="0" y="218" width="400" height="62" fill="var(--accent-soft)"/><line x1="0" y1="218" x2="400" y2="218" stroke="var(--line)" stroke-width="2"/>` +
      (pk === '後' ? emoji + table : table + emoji) + '</svg>';
    return { prompt: svg, sub: `${name.replace(/\[[^\]]*\]/g, '')} は 　 どこ に 　 ${verb === 'ある' ? 'あります' : 'います'} か 。`.replace(/ /g, ''), subJp: true, options: opts.map(o => jp(o, { click: false })), answer: opts.indexOf(sent(pk, V)), why: verb === 'ある' ? 'Une chose : あります.' : 'Un animal : います.', g: '8-P' };
  }
  /* vocabulaire de la leçon : mot → sens */
  function vocabQuestion() {
    const pool = lessonWords().filter(e => e.fr);
    const e = pick(pool);
    const others = shuffle([...new Set(pool.filter(x => x.fr !== e.fr).map(x => x.fr))]).slice(0, 3);
    const o = shuffle([e.fr, ...others]);
    return { prompt: `<span class="jt" style="font-size:calc(var(--jp-size)*1.6)">${rubyize(e.k)}</span>`, sub: 'Que veut dire ce mot ?', options: o.map(esc), answer: o.indexOf(e.fr), g: e.g };
  }
  /* kana → rōmaji (leçons 1 et 2) */
  function kanaQuestion() {
    const pool = L.kanji.filter(k => k.romaji);
    const k = pick(pool);
    const near = shuffle(pool.filter(x => x.romaji !== k.romaji && (x.romaji[0] === k.romaji[0] || x.romaji.slice(-1) === k.romaji.slice(-1))));
    const rest = shuffle(pool.filter(x => x.romaji !== k.romaji && !near.includes(x)));
    const o = shuffle([k.romaji, ...[...new Set([...near, ...rest].map(x => x.romaji))].slice(0, 3)]);
    return { prompt: `<span class="jp" style="font-size:calc(var(--jp-size)*3.2);line-height:1.1">${esc(k.k)}</span>`, sub: 'Comment se lit ce caractère ?', options: o.map(esc), answer: o.indexOf(k.romaji) };
  }
  /* nombres et prix (leçons 3 et 4) */
  const DIG = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
  const HYAKU = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
  const SEN = ['', 'せん', 'にせん', 'さんぜん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はっせん', 'きゅうせん'];
  const HYAKU_BAD = ['', 'いちひゃく', 'にひゃく', 'さんひゃく', 'よんひゃく', 'ごひゃく', 'ろくひゃく', 'ななひゃく', 'はちひゃく', 'きゅうひゃく'];
  const SEN_BAD = ['', 'いちせん', 'にせん', 'さんせん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はちせん', 'きゅうせん'];
  function under1e4(n, bad) {
    const th = Math.floor(n / 1000), hu = Math.floor(n / 100) % 10, te = Math.floor(n / 10) % 10, un = n % 10;
    return (bad ? SEN_BAD : SEN)[th] + (bad ? HYAKU_BAD : HYAKU)[hu] + (te ? (te > 1 ? DIG[te] : '') + 'じゅう' : '') + DIG[un];
  }
  function numReading(n, bad) {
    if (n === 0) return 'ゼロ';
    const man = Math.floor(n / 10000), rest = n % 10000;
    return (man ? (man === 1 && bad ? '' : under1e4(man, false)) + 'まん' : '') + under1e4(rest, bad);
  }
  function numberQuestion() {
    const [lo, hi] = L.numRange || [1, 99999];
    const shapes = [() => 1 + Math.floor(Math.random() * 99), () => 100 * (1 + Math.floor(Math.random() * 9)), () => 1000 * (1 + Math.floor(Math.random() * 9)),
      () => 100 * Math.floor(1 + Math.random() * 99), () => 10 * Math.floor(10 + Math.random() * 990), () => 10000 + 1000 * Math.floor(Math.random() * 90)];
    let n; do { n = pick(shapes)(); } while (n < lo || n > hi);
    const yen = L.numYen !== false && n >= 10;
    const correct = numReading(n) + (yen ? 'えん' : '');
    const set = new Set([correct]);
    const bad = numReading(n, true) + (yen ? 'えん' : ''); if (bad !== correct) set.add(bad);
    const tweak = [n + 100, n - 100, n * 10, n + 1000, Math.floor(n / 10), n + 10].filter(x => x > 0 && x !== n && x < 100000);
    shuffle(tweak).forEach(x => { if (set.size < 4) set.add(numReading(x) + (yen ? 'えん' : '')); });
    const o = shuffle([...set].slice(0, 4));
    return { prompt: `<span class="jp" style="font-size:calc(var(--jp-size)*2.4)">${n.toLocaleString('fr-FR')}${yen ? ' 円' : ''}</span>`, sub: yen ? 'いくらですか。 Comment lit-on ce prix ?' : 'Comment lit-on ce nombre ?', options: o.map(esc), answer: o.indexOf(correct), g: L.numFiche };
  }
  /* adjectifs : formes (leçons 5, 11, 12) */
  const ADJ_LABEL = { neg: 'négatif', past: 'passé', pastneg: 'passé négatif', te: 'forme ～くて／～で', pres: 'présent' };
  function adjForm(a, f) {
    const k = a.k.replace(/な$/, ''), i = a.at === 'i';
    const st = a.base === 'いい' ? 'よ' : k.slice(0, -1);
    if (i) return { pres: k + 'です', neg: st + 'くないです', past: st + 'かったです', pastneg: st + 'くなかったです', te: st + 'くて' }[f];
    return { pres: k + 'です', neg: k + 'じゃありません', past: k + 'でした', pastneg: k + 'じゃありませんでした', te: k + 'で' }[f];
  }
  function adjQuestion() {
    const pool = window.DICT.filter(e => e.at && (L.adjs ? L.adjs.includes(e.base) : true));
    const a = pick(pool), f = pick(L.adjForms || ['neg']);
    const correct = adjForm(a, f);
    const raw = a.k.replace(/な$/, '');
    const w = new Set([adjForm(Object.assign({}, a, { at: a.at === 'i' ? 'na' : 'i', k: raw }), f)]);
    if (a.at === 'i') w.add({ neg: raw + 'じゃありません', past: raw + 'でした', pastneg: raw + 'くなかったです', te: raw + 'で', pres: raw + 'です' }[f]);
    else w.add({ neg: raw.slice(0, -1) + 'くないです', past: raw + 'かったです', pastneg: raw + 'くなかったです', te: raw + 'くて', pres: raw + 'です' }[f]);
    if (a.base === 'いい') w.add({ neg: 'いくないです', past: 'いかったです', pastneg: 'いくなかったです', te: 'いくて', pres: 'いいです' }[f]);
    Object.keys(ADJ_LABEL).filter(x => x !== f && (L.adjForms || []).includes(x)).forEach(x => w.add(adjForm(a, x)));
    w.delete(correct);
    const o = shuffle([correct, ...shuffle([...w].filter(x => x && baseOf(x) !== baseOf(correct))).slice(0, 3)]);
    return { prompt: `<span class="jt">${rubyize(a.k)}</span><span class="arrow">→</span><span class="muted">${ADJ_LABEL[f]} ?</span>`, sub: a.fr + ' · adjectif en ' + (a.at === 'i' ? 'い' : 'な'), options: o.map(x => jp(x, { click: false })), answer: o.indexOf(correct), g: L.adjFiche };
  }
  const GENS = { vocab: vocabQuestion, kana: kanaQuestion, number: numberQuestion, adj: adjQuestion, clock: clockQuestion, aruiru: aruiruQuestion, counter: counterQuestion, scene: sceneQuestion, conj: () => conjQuestion(), sprint: () => sprintQuestion() };
  window.__test = { GENS, conj, teForm, naiForm, setLesson: n => { L = COURSE[n]; setVerbs(); }, adjForm };
  function exGen(ex, body, tools) { quizRunner(body, tools, () => GENS[ex.gen](), 0); }

  function exTable(ex, body, tools) {
    const forms = ['masu', 'neg', 'past', 'pastneg'];
    const cells = [];
    const t = h('table', { class: 'conj conj-table' },
      h('tr', null, h('th', null, ''), ['現在 ～ます', '現在 ～ません', '過去 ～ました', '過去 ～ませんでした'].map(x => h('th', null, x))),
      ex.rows.map(([k, given], i) => {
        const v = DIDX.get(k);
        return h('tr', null, h('td', { class: 'note' }, given < 0 ? 'れい' : String(i)), forms.map((fm, j) => {
          const val = rubyize(conj(v, fm));
          if (given < 0 || j === given) return h('td', { html: val, class: given < 0 ? 'given ex' : 'given' });
          const b = h('button', { class: 'cellrev', 'aria-label': 'Révéler' }, '？');
          b.addEventListener('click', () => { b.innerHTML = val; b.classList.add('shown'); speak(kanaOf(conj(v, fm))); });
          cells.push([b, val]);
          return h('td', null, b);
        }));
      }));
    tools.append(h('button', { class: 'btn', onclick: () => cells.forEach(([b, v]) => { b.innerHTML = v; b.classList.add('shown'); }) }, 'Tout révéler'), h('button', { class: 'btn ghost', onclick: render }, 'Tout cacher'));
    body.append(h('div', { class: 'tablewrap' }, t));
  }

  /* ---------- kanji ---------- */
  const measure = (() => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.style.position = 'absolute'; s.setAttribute('aria-hidden', 'true'); return s; })();
  const sampleCache = {};
  function strokeSamples(k) {
    if (sampleCache[k]) return sampleCache[k];
    if (!measure.isConnected) document.body.append(measure);
    sampleCache[k] = (KVG[k] || []).map(d => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); measure.append(p);
      const len = p.getTotalLength(); const pts = [];
      for (let i = 0; i < 32; i++) { const q = p.getPointAtLength(len * i / 31); pts.push([q.x, q.y]); }
      p.remove(); return { pts, len };
    });
    return sampleCache[k];
  }
  function resample(pts, n = 32) {
    if (pts.length < 2) return Array(n).fill(pts[0] || [0, 0]);
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = d[d.length - 1] || 1, out = []; let j = 0;
    for (let i = 0; i < n; i++) {
      const t = total * i / (n - 1); while (j < d.length - 2 && d[j + 1] < t) j++;
      const seg = (d[j + 1] - d[j]) || 1, r = (t - d[j]) / seg;
      out.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * r, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * r]);
    }
    return out;
  }
  const meanDist = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
  function strokeFits(drawn, exp) {
    const tol = exp.len < 18 ? 17 : 13;
    return meanDist(drawn, exp.pts) < tol && Math.hypot(drawn[0][0] - exp.pts[0][0], drawn[0][1] - exp.pts[0][1]) < 24 && Math.hypot(drawn[31][0] - exp.pts[31][0], drawn[31][1] - exp.pts[31][1]) < 24;
  }

  function viewKanji() {
    const all = [...L.kanji, ...(L.kanjiVerbs || [])];
    if (!all.length) return h('section', { class: 'sheet' }, h('p', { class: 'muted' }, 'Pas de kanji dans cette leçon.'));
    const K = all.find(x => x.k === state.kanji) || all[0];
    const reading = L.exercises.find(e => e.sec === 'kanji');
    const mode = state.kanjiMode === 'read' && reading ? 'read' : 'trace';
    const nav = h('nav', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:10px' },
      h('div', { class: 'eyebrow' }, L.kanjiTitle),
      h('div', { class: 'kgrid' }, L.kanji.map(btn)),
      L.kanjiVerbs && L.kanjiVerbs.length ? [h('div', { class: 'eyebrow' }, 'Kanji des verbes (hors liste du manuel)'), h('div', { class: 'kgrid' }, L.kanjiVerbs.map(btn))] : '',
      reading ? h('button', { class: 'btn' + (mode === 'read' ? ' primary' : ''), onclick: () => { state.kanjiMode = mode === 'read' ? 'trace' : 'read'; render(); } }, mode === 'read' ? '← Tracé des kanji' : (L.exercises.filter(e => e.sec === 'kanji').length > 1 ? '読みましょう · exercices' : '読みましょう · lecture')) : '',
      pageBtn(L.kanjiPages[0], '読み・書き編 p.' + L.kanjiPages[0]));
    function btn(x) { return h('button', { class: 'kbtn', 'aria-current': String(mode === 'trace' && x.k === K.k), onclick: () => { state.kanji = x.k; state.kanjiMode = 'trace'; render(); } }, x.k); }
    if (mode === 'read') {
      const many = L.exercises.filter(e => e.sec === 'kanji').length > 1;
      if (!many) return h('div', { class: 'split' }, nav, h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:16px;min-width:0' }, exerciseView(reading, 'kanji')));
      return [h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => { state.kanjiMode = 'trace'; render(); } }, '← Tracé des caractères'), h('span', { class: 'muted' }, L.kanjiTitle)), viewSection('kanji')];
    }
    const info = h('div', { class: 'kinfo' },
      h('div', { class: 'big' }, K.k),
      h('div', { class: 'fr', style: 'font-size:1.4em;font-weight:700' }, K.fr),
      h('div', { class: 'readings' },
        K.romaji ? [h('span', { class: 'lab' }, 'ローマ字'), h('span', null, K.romaji)] : [
        h('span', { class: 'lab' }, 'クンヨミ'), h('span', null, K.kun || '—'),
        h('span', { class: 'lab' }, 'オンヨミ'), h('span', null, K.on || '—')],
        h('span', { class: 'lab' }, '画数'), h('span', null, (KVG[K.k] || []).length + '画'),
        K.bu ? [h('span', { class: 'lab' }, '部首'), h('span', null, K.bu)] : '',
        K.ant ? [h('span', { class: 'lab' }, '反対 ⇄'), h('span', null, K.ant)] : ''),
      h('div', { class: 'exbox' }, (K.ex || []).map(([m, fr]) => h('div', { class: 'row' }, h('span', { class: 'jt sm', html: rubyize(m) }), h('span', { class: 'muted' }, fr)))));
    return h('div', { class: 'split' }, nav, h('section', { class: 'sheet', style: 'display:flex;flex-direction:column;gap:12px' },
      h('div', { class: 'pill' }, h('span', { class: 'pill-l' }, h('span', { class: 'jl', html: rubyize('漢字[かんじ]') }), h('span', { class: 'din' }, 'Kanji')), h('span', { class: 'pill-r' }, h('span', { class: 'tt', html: rubyize(L.kanjiTitle.split(' · ')[0]) }))),
      h('div', { class: 'kanji-stage' }, info, kanjiBoard(K.k)), folio(L.kanjiPages[0])));
  }

  function kanjiBoard(k) {
    const NS = 'http://www.w3.org/2000/svg';
    const strokes = KVG[k] || [];
    const samples = strokeSamples(k);
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 109 109');
    svg.innerHTML = `<g stroke="var(--line)" stroke-width=".6" stroke-dasharray="2 2"><line x1="54.5" y1="0" x2="54.5" y2="109"/><line x1="0" y1="54.5" x2="109" y2="54.5"/></g>`;
    const gGuide = document.createElementNS(NS, 'g'), gDone = document.createElementNS(NS, 'g'), gHint = document.createElementNS(NS, 'g');
    [gGuide, gDone, gHint].forEach(g => { g.setAttribute('fill', 'none'); g.setAttribute('stroke-linecap', 'round'); g.setAttribute('stroke-linejoin', 'round'); svg.append(g); });
    gGuide.setAttribute('stroke', 'var(--line)'); gGuide.setAttribute('stroke-width', '4');
    gDone.setAttribute('stroke', 'var(--ink)'); gDone.setAttribute('stroke-width', '3.4');
    gHint.setAttribute('stroke', 'var(--accent)'); gHint.setAttribute('stroke-width', '4');
    const canvas = h('canvas');
    const wrap = h('div', { class: 'board-wrap board-bg' }, svg, canvas);
    const fb = h('div', { class: 'kfeedback' }, 'Tracez le premier trait.');
    let idx = 0, fails = 0, errors = 0, guide = true;
    const mkPath = (d, g) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); g.append(p); return p; };
    function drawGuide() {
      gGuide.innerHTML = ''; if (!guide) return;
      strokes.forEach((d, i) => { if (i >= idx) mkPath(d, gGuide); });
      if (idx < strokes.length) { const [x, y] = samples[idx].pts[0]; const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', '2.6'); c.setAttribute('fill', 'var(--accent)'); c.setAttribute('stroke', 'none'); gGuide.append(c); }
    }
    function reset() { idx = 0; fails = 0; errors = 0; gDone.innerHTML = ''; gHint.innerHTML = ''; clearInk(); drawGuide(); fb.className = 'kfeedback'; fb.textContent = 'Tracez le premier trait.'; }
    function animate() {
      reset(); gGuide.innerHTML = '';
      strokes.forEach((d, i) => {
        const p = mkPath(d, gHint); const len = samples[i].len;
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        const delay = strokes.slice(0, i).reduce((s, _, j) => s + samples[j].len * 14 + 250, 300);
        p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: len * 14, delay, fill: 'forwards', easing: 'ease-in-out' });
        const [x, y] = samples[i].pts[0];
        const t = document.createElementNS(NS, 'text'); t.setAttribute('x', x - 4); t.setAttribute('y', y - 2); t.setAttribute('font-size', '6'); t.setAttribute('fill', 'var(--accent)'); t.setAttribute('stroke', 'none'); t.textContent = i + 1;
        t.style.opacity = 0; t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay, fill: 'forwards' }); gHint.append(t);
      });
      fb.textContent = 'Ordre des traits : regardez, puis tracez.';
      const total = strokes.reduce((s, _, j) => s + samples[j].len * 14 + 250, 300);
      setTimeout(() => { if (wrap.isConnected) { gHint.innerHTML = ''; drawGuide(); fb.textContent = 'À vous : tracez le premier trait.'; } }, total + 600);
    }
    // encre
    let ctx, cur = null, dpr = 1;
    function sizeCanvas() { const r = canvas.getBoundingClientRect(); dpr = devicePixelRatio || 1; canvas.width = r.width * dpr; canvas.height = r.height * dpr; ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineCap = ctx.lineJoin = 'round'; }
    function clearInk() { if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height); }
    const toUnit = (e, r) => [(e.clientX - r.left) * 109 / r.width, (e.clientY - r.top) * 109 / r.height];
    canvas.addEventListener('pointerdown', e => {
      if (!ctx) sizeCanvas(); if (idx >= strokes.length) return;
      canvas.setPointerCapture(e.pointerId); const r = canvas.getBoundingClientRect();
      cur = { r, pts: [toUnit(e, r)], last: [e.clientX - r.left, e.clientY - r.top], id: e.pointerId };
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    });
    canvas.addEventListener('pointermove', e => {
      if (!cur || e.pointerId !== cur.id) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of evs) {
        const x = ev.clientX - cur.r.left, y = ev.clientY - cur.r.top;
        ctx.lineWidth = Math.max(4, cur.r.width / 28) * (ev.pointerType === 'pen' && ev.pressure ? 0.6 + ev.pressure * 0.8 : 1);
        ctx.beginPath(); ctx.moveTo(cur.last[0], cur.last[1]); ctx.lineTo(x, y); ctx.stroke();
        cur.last = [x, y]; cur.pts.push(toUnit(ev, cur.r));
      }
    });
    const end = e => {
      if (!cur || e.pointerId !== cur.id) return;
      const drawn = resample(cur.pts); cur = null;
      if (strokeFits(drawn, samples[idx])) {
        mkPath(strokes[idx], gDone); idx++; fails = 0; gHint.innerHTML = ''; clearInk(); drawGuide();
        if (idx === strokes.length) { fb.className = 'kfeedback ok-t'; fb.textContent = errors ? `完成！ ${errors} erreur${errors > 1 ? 's' : ''} en route.` : '完成！ Parfait, sans erreur.'; }
        else { fb.className = 'kfeedback'; fb.textContent = `Trait ${idx + 1} / ${strokes.length}`; }
        return;
      }
      errors++; fails++;
      let msg = 'Trait non reconnu. Réessayez.';
      if (strokeFits(drawn.slice().reverse(), samples[idx])) msg = 'Bon trait, mais dans le mauvais sens.';
      else { const j = samples.findIndex((s, i) => i > idx && strokeFits(drawn, s)); if (j > 0) msg = `Ordre des traits : c’est le trait n°${j + 1}. Il faut d’abord le n°${idx + 1}.`; }
      fb.className = 'kfeedback bad-t'; fb.textContent = msg;
      ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bad'); ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();
      setTimeout(clearInk, 450);
      if (fails >= 2) { gHint.innerHTML = ''; const p = mkPath(strokes[idx], gHint); const len = samples[idx].len; p.style.strokeDasharray = len; p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: Math.max(400, len * 14), fill: 'forwards' }); }
    };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
    new ResizeObserver(() => sizeCanvas()).observe(canvas);
    requestAnimationFrame(() => { sizeCanvas(); drawGuide(); });
    const guideBtn = h('button', { class: 'btn', 'aria-pressed': 'true', onclick: () => { guide = !guide; guideBtn.setAttribute('aria-pressed', String(guide)); guideBtn.textContent = guide ? 'Masquer le modèle' : 'Afficher le modèle'; drawGuide(); } }, 'Masquer le modèle');
    return h('div', { style: 'display:flex;flex-direction:column;gap:12px' },
      wrap, fb,
      h('div', { class: 'row', style: 'justify-content:center' },
        h('button', { class: 'btn primary', onclick: animate }, icon('play'), 'Ordre des traits'),
        guideBtn,
        h('button', { class: 'btn ghost', onclick: reset }, 'Effacer')),
      h('p', { class: 'note', style: 'text-align:center' }, 'Tracés : KanjiVG (Ulrich Apel), licence CC BY-SA 3.0.'));
  }

  /* ---------- jeux ---------- */
  function viewGames() {
    const games = [
      ['対戦', 'Duel au tableau', 'Deux élèves, un écran coupé en deux. Même question des deux côtés : le premier qui répond juste marque. Une erreur bloque 1,5 s.', openDuel],
      ['かるた', 'Karuta', 'Les cartes de vocabulaire sont posées au tableau. L’ordinateur lit un mot, le premier qui touche la bonne carte gagne le point pour son équipe.', openKaruta],
      ['くじ', 'Élève au hasard', 'Tire un nom sans répéter tant que toute la classe n’est pas passée.', () => openPicker()],
      ['時計', 'Minuteur', 'Compte à rebours visible de tout le fond de la salle, avec sonnerie.', openTimer],
      ['診断', 'Diagnostic de l’écran', 'À faire mercredi en salle : stylet ou doigt, pression, multi-touch, voix japonaise.', openDiag]
    ];
    return [
      h('div', { class: 'games' }, games.map(([j, t, d, fn]) => h('button', { class: 'game-card', onclick: fn }, h('span', { class: 'jp' }, j), h('b', null, t), h('span', { class: 'muted' }, d))))
    ];
  }
  function fullScreen(title, body, onClose) {
    const close = () => { el.remove(); if (onClose) onClose(); };
    const el = h('div', { class: 'full' },
      h('div', { class: 'full-bar' }, h('h3', { style: 'flex:1' }, title), h('button', { class: 'btn', onclick: close }, icon('close'), 'Fermer')),
      body);
    document.body.append(el);
    try { el.requestFullscreen && el.requestFullscreen().catch(() => {}); } catch (e) { /* plein écran facultatif */ }
    return { el, close };
  }

  function openDuel() {
    const TARGET = 7;
    const sides = { aka: { score: 0, lock: 0 }, shiro: { score: 0, lock: 0 } };
    let q = null, done = false;
    const body = h('div', { class: 'full-body duel' });
    const els = {};
    ['aka', 'shiro'].forEach(s => {
      els[s] = h('div', { class: 'duel-side ' + s });
      body.append(els[s]);
    });
    function newQ() { q = GENS[pick(L.duel)](); draw(); }
    function draw() {
      ['aka', 'shiro'].forEach(s => {
        const side = sides[s], el = els[s]; el.innerHTML = '';
        el.classList.toggle('locked', side.lock > Date.now());
        el.append(
          h('div', { class: 'jp', style: 'font-size:2em;font-weight:600' }, s === 'aka' ? '紅組' : '白組'),
          h('div', { class: 'duel-score' }, `${side.score} / ${TARGET}`),
          h('div', { html: q.prompt }), q.sub ? (q.subJp ? h('div', { class: 'jt', html: rubyize(q.sub) }) : h('div', { class: 'muted' }, q.sub)) : '',
          h('div', { class: 'choices' }, q.options.map((o, i) => h('button', { class: 'choice', html: o, onpointerdown: ev => { ev.preventDefault(); answer(s, i, ev.currentTarget); } }))));
      });
    }
    function answer(s, i, btn) {
      const side = sides[s]; if (done || side.lock > Date.now()) return;
      if (i === q.answer) {
        side.score++; btn.classList.add('ok');
        if (side.score >= TARGET) { done = true; addScore(s, 1); setTimeout(() => win(s), 300); return; }
        setTimeout(newQ, 450);
      } else {
        btn.classList.add('bad'); side.lock = Date.now() + 1500; els[s].classList.add('locked');
        setTimeout(() => els[s].classList.remove('locked'), 1500);
      }
    }
    function win(s) {
      body.innerHTML = '';
      body.append(h('div', { class: 'duel-side ' + s, style: 'grid-column:1/-1' },
        h('div', { class: 'jp', style: 'font-size:4em;font-weight:600' }, (s === 'aka' ? '紅組' : '白組') + 'の勝ち！'),
        h('div', { class: 'duel-score' }, `${sides.aka.score} — ${sides.shiro.score}`),
        h('p', null, '+1 point au tableau des scores.'),
        h('button', { class: 'btn primary', onclick: () => { sides.aka.score = sides.shiro.score = 0; done = false; body.innerHTML = ''; body.append(els.aka, els.shiro); newQ(); } }, 'Revanche')));
    }
    fullScreen('対戦 · Duel — premier à ' + TARGET, body);
    newQ();
  }

  function openKaruta() {
    const pool = shuffle(lessonWords().filter(e => !['particule', 'interrogatif', 'démonstratif', 'conjonction', 'indéfini', 'réponse', 'nom propre', 'expression', 'suffixe', 'adverbe'].includes(e.c))).slice(0, 12);
    let target = null, remaining = pool.slice(), hint = !jaVoice;
    const prompt = h('div', { class: 'prompt-box' });
    const grid = h('div', { class: 'karuta' });
    const award = h('div', { class: 'row', hidden: true },
      h('span', null, 'Point pour :'),
      h('button', { class: 'btn', style: 'background:var(--aka);color:#fff;border-color:var(--aka)', onclick: () => { addScore('aka', 1); nextWord(); } }, '紅組'),
      h('button', { class: 'btn', onclick: () => { addScore('shiro', 1); nextWord(); } }, '白組'),
      h('button', { class: 'btn ghost', onclick: nextWord }, 'personne'));
    pool.forEach(e => {
      const c = h('button', { class: 'kcard' }, h('span', { class: 'kj', html: esc(e.base) }), e.base !== e.r ? h('span', { class: 'kn' }, e.r) : null);
      c.addEventListener('pointerdown', ev => {
        ev.preventDefault(); if (!target || !award.hidden) return;
        if (e === target) { c.classList.add('gone'); remaining = remaining.filter(x => x !== e); award.hidden = false; prompt.querySelector('.fr').textContent = e.fr + ' — ' + e.base; }
        else { c.classList.remove('bad'); void c.offsetWidth; c.classList.add('bad'); }
      });
      grid.append(c);
    });
    function nextWord() {
      award.hidden = true;
      if (!remaining.length) { prompt.innerHTML = ''; prompt.append(h('span', { class: 'fr' }, 'Toutes les cartes sont prises !')); return; }
      target = pick(remaining); drawPrompt(); say();
    }
    const say = () => target && speak(target.r.split('／')[0]);
    function drawPrompt() {
      prompt.innerHTML = '';
      prompt.append(h('button', { class: 'btn primary', onclick: say }, icon('play'), 'Relire'),
        h('span', { class: 'fr' }, hint ? target.fr : '…'),
        h('button', { class: 'btn ghost', onclick: () => { hint = !hint; drawPrompt(); } }, hint ? 'Cacher l’indice' : 'Indice en français'),
        h('span', { class: 'muted' }, `${remaining.length} cartes`));
    }
    const body = h('div', { class: 'full-body pad' }, h('div', { class: 'wrap' },
      jaVoice ? null : h('p', { class: 'warn' }, 'Pas de voix japonaise sur cet appareil : le mot est donné en français.'),
      prompt, award, grid));
    fullScreen('かるた · Karuta', body);
    nextWord();
  }

  /* ---------- tirage au sort ---------- */
  let bag = [];
  function openPicker(auto) {
    let ov; const name = h('div', { class: 'picker-name' }, '…');
    const c = h('div');
    function draw() {
      if (!state.names.length) { name.textContent = 'Liste vide'; return; }
      if (!bag.length) bag = shuffle(state.names);
      const chosen = bag.pop(); let k = 0;
      const spin = setInterval(() => { name.textContent = pick(state.names); if (++k > 12) { clearInterval(spin); name.textContent = chosen; } }, 70);
    }
    function edit() {
      const ta = h('textarea', { id: 'names-edit' }); ta.value = state.names.join('\n');
      c.innerHTML = '';
      c.append(modalHead('Liste de la classe', () => ov), h('p', { class: 'muted' }, 'Un prénom par ligne. La liste reste sur cet appareil.'), ta,
        h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => { state.names = ta.value.split('\n').map(s => s.trim()).filter(Boolean); store.set('names', state.names); bag = []; main(); } }, 'Enregistrer')));
    }
    function main() {
      c.innerHTML = '';
      c.append(modalHead('くじ · Élève au hasard', () => ov), name,
        h('div', { class: 'row', style: 'justify-content:center' }, h('button', { class: 'btn primary', onclick: draw }, icon('dice'), 'Tirer'), h('button', { class: 'btn ghost', onclick: edit }, 'Modifier la liste')),
        h('p', { class: 'note', style: 'text-align:center' }, `${bag.length || state.names.length} élève(s) pas encore passé(s) dans ce tour.`));
    }
    main(); ov = overlay(c, 'sm'); if (auto) draw();
  }

  /* ---------- minuteur ---------- */
  let timerEl = null;
  function openTimer() {
    if (timerEl) { timerEl.remove(); timerEl = null; return; }
    let left = 60, run = null;
    const t = h('div', { class: 't' });
    const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const upd = () => { t.textContent = fmt(left); };
    const stop = () => { clearInterval(run); run = null; };
    const start = () => { if (run || left <= 0) return; timerEl.classList.remove('end'); run = setInterval(() => { left--; upd(); if (left <= 0) { stop(); timerEl.classList.add('end'); beep(); } }, 1000); };
    timerEl = h('div', { class: 'timer' }, t,
      h('div', { class: 'row' }, [30, 60, 180, 300].map(s => h('button', { class: 'btn', onclick: () => { stop(); left = s; upd(); start(); } }, s < 60 ? s + ' s' : s / 60 + ' min'))),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => run ? stop() : start() }, 'Pause / reprise'), h('button', { class: 'btn ghost', onclick: () => { stop(); timerEl.remove(); timerEl = null; } }, icon('close'))));
    upd(); document.body.append(timerEl);
  }
  function beep() {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      [0, .35, .7].forEach(d => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.25, ac.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d + .3); o.start(ac.currentTime + d); o.stop(ac.currentTime + d + .3); });
    } catch (e) { /* audio indisponible */ }
  }

  /* ---------- annotation ---------- */
  const ink = {
    on: false, color: null, canvas: null, ctx: null, bar: null, live: new Map(),
    toggle() { this.on ? this.stop() : this.start(); renderTop(); },
    start() {
      this.on = true;
      if (!this.canvas) {
        this.canvas = h('canvas', { id: 'ink' }); document.body.append(this.canvas);
        const fit = () => { const d = devicePixelRatio || 1; const img = this.ctx && this.canvas.width ? this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height) : null; this.canvas.width = innerWidth * d; this.canvas.height = innerHeight * d; this.ctx = this.canvas.getContext('2d'); if (img) this.ctx.putImageData(img, 0, 0); this.ctx.setTransform(d, 0, 0, d, 0, 0); this.ctx.lineCap = this.ctx.lineJoin = 'round'; };
        fit(); addEventListener('resize', fit);
        this.canvas.addEventListener('pointerdown', e => { this.canvas.setPointerCapture(e.pointerId); this.live.set(e.pointerId, [e.clientX, e.clientY]); });
        this.canvas.addEventListener('pointermove', e => {
          const last = this.live.get(e.pointerId); if (!last) return;
          const c = this.ctx; c.strokeStyle = this.color || getComputedStyle(document.documentElement).getPropertyValue('--ink');
          for (const ev of (e.getCoalescedEvents ? e.getCoalescedEvents() : [e])) {
            c.lineWidth = 4 * (ev.pointerType === 'pen' && ev.pressure ? .5 + ev.pressure : 1);
            c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(ev.clientX, ev.clientY); c.stroke(); last[0] = ev.clientX; last[1] = ev.clientY;
          }
        });
        const up = e => this.live.delete(e.pointerId);
        this.canvas.addEventListener('pointerup', up); this.canvas.addEventListener('pointercancel', up);
      }
      this.canvas.classList.add('active');
      const sw = (c, lab) => { const b = h('button', { class: 'swatch', style: `background:${c || 'var(--ink)'}`, 'aria-label': lab, 'aria-pressed': String(this.color === c), onclick: () => { this.color = c; this.bar.querySelectorAll('.swatch').forEach(x => x.setAttribute('aria-pressed', String(x === b))); } }); return b; };
      this.bar = h('div', { class: 'inkbar' }, sw(null, 'Craie / encre'), sw('#e0483f', 'Rouge'), sw('#3f8fd2', 'Bleu'), sw('#e9b824', 'Jaune'),
        h('button', { class: 'btn', onclick: () => this.ctx.clearRect(0, 0, innerWidth, innerHeight) }, 'Effacer'),
        h('button', { class: 'btn primary', onclick: () => this.toggle() }, 'Terminer'));
      document.body.append(this.bar);
    },
    stop() { this.on = false; this.canvas.classList.remove('active'); this.ctx.clearRect(0, 0, innerWidth, innerHeight); this.bar.remove(); }
  };

  /* ---------- diagnostic ---------- */
  function openDiag() {
    const facts = h('dl', { class: 'kv' });
    const seen = { types: new Set(), maxTouch: 0, pressure: new Set(), tilt: false };
    const active = new Set();
    const fill = () => {
      facts.innerHTML = '';
      const rows = [
        ['Écran', `${screen.width}×${screen.height} · fenêtre ${innerWidth}×${innerHeight} · ratio ${devicePixelRatio}`],
        ['Points tactiles annoncés', String(navigator.maxTouchPoints)],
        ['Entrées détectées', seen.types.size ? [...seen.types].join(', ') : '— touchez la zone'],
        ['Stylet reconnu', seen.types.has('pen') ? '<span class="ok-t">oui</span>' : (seen.types.size ? '<span class="bad-t">non (vu comme ' + [...seen.types].join('/') + ')</span>' : '—')],
        ['Pression variable', seen.pressure.size > 2 ? '<span class="ok-t">oui</span>' : (seen.types.size ? 'non' : '—')],
        ['Doigts simultanés (max)', String(seen.maxTouch)],
        ['Voix japonaise', jaVoice ? `<span class="ok-t">${esc(jaVoice.name)}</span>` : '<span class="bad-t">aucune</span>'],
        ['Navigateur', esc(navigator.userAgent)]
      ];
      rows.forEach(([k, v]) => facts.append(h('dt', null, k), h('dd', { html: v })));
    };
    const cv = h('canvas');
    const pad = h('div', { class: 'diag-pad' }, cv, h('span', null, 'Touchez ici avec le stylet, puis un doigt, puis deux doigts, puis la paume.'));
    let ctx;
    const prep = () => { const r = pad.getBoundingClientRect(); cv.width = r.width; cv.height = r.height; ctx = cv.getContext('2d'); ctx.lineCap = 'round'; };
    pad.addEventListener('pointerdown', e => { if (!ctx) prep(); pad.setPointerCapture(e.pointerId); active.add(e.pointerId); seen.types.add(e.pointerType); seen.maxTouch = Math.max(seen.maxTouch, active.size); fill(); });
    pad.addEventListener('pointermove', e => {
      if (!active.has(e.pointerId)) return;
      if (e.pressure && e.pressure !== 0.5) seen.pressure.add(Math.round(e.pressure * 20));
      const r = pad.getBoundingClientRect();
      ctx.fillStyle = e.pointerType === 'pen' ? '#3f8fd2' : e.pointerType === 'touch' ? '#e0483f' : '#24855a';
      const w = Math.max(3, (e.width || 4) / 2);
      ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, w, 0, 7); ctx.fill();
    });
    const up = e => { active.delete(e.pointerId); fill(); };
    pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
    fill();
    const body = h('div', { class: 'full-body pad' }, h('div', { class: 'wrap' },
      h('p', null, 'Bleu = stylet, rouge = doigt, vert = souris. Notez ce tableau ou prenez-le en photo pour me le renvoyer.'),
      h('div', { class: 'diag' }, pad, h('div', { class: 'sheet' }, facts,
        h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'btn primary', onclick: () => speak('こんにちは。ゆたかな にほんご です。') }, icon('play'), 'Tester la voix'), h('button', { class: 'btn ghost', onclick: () => { ctx && ctx.clearRect(0, 0, cv.width, cv.height); seen.types.clear(); seen.pressure.clear(); seen.maxTouch = 0; fill(); } }, 'Effacer'))))));
    fullScreen('診断 · Diagnostic de l’écran', body);
    requestAnimationFrame(prep);
  }

  /* ================= démarrage ================= */
  addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); const o = document.querySelectorAll('.overlay'); if (o.length) o[o.length - 1].remove(); } });
  window.__yk = { GENS, setLesson };
  applyPrefs(); renderTop(); render();
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => renderTop()); } catch (e) { /* ancien navigateur */ }
})();
