/* MRFPS glossary · thesaurus · semantic search — prototype */
const DATA = window.MRFPS_DATA;
const EMB = window.MRFPS_EMB;
const C = DATA.concepts;
const byId = Object.fromEntries(C.map(c => [c.id, c]));
// hide empty domains (e.g. "new – awaiting classification" when nothing is new)
const DOM = Object.fromEntries(Object.entries(DATA.domains).filter(([k]) => C.some(c => c.domain === k)));
const $app = document.getElementById('app');
/* הגדרות מורחבות באתר "מושגי השלד והנתונים של MRFPS" */
const EXT_BASE = 'https://giladkeinan.github.io/mrfps-site/';
const EXT_DEF = {"c001": [["אונטולוגיה משימתית ותשתית הידע", "index.html#def-ontology"]], "c012": [["אתגור מובנה", "index.html#def-challenge"]], "c014": [["אימות", "creation.html#def-verification"]], "c015": [["אונטולוגיה משימתית ותשתית הידע", "index.html#def-ontology"]], "c021": [["פער מוכנות", "index.html#def-readiness-gap"]], "c022": [["גורמים קשים וגורמים רכים", "index.html#def-soft-factors"]], "c023": [["גורמים קשים וגורמים רכים", "index.html#def-soft-factors"]], "c024": [["אונטולוגיה משימתית ותשתית הידע", "index.html#def-ontology"]], "c025": [["זמן כפול (מודל דו-זמני)", "index.html#def-bitemporal"]], "c028": [["מוכנות מתיישנת", "index.html#def-decaying"], ["משולש איכות הראיות", "index.html#def-evidence-quality"]], "c029": [["החלטה אנושית", "index.html#def-decision"]], "c030": [["סוג המידע", "index.html#def-info-type"]], "c040": [["התפשטות השפעה וחשיפת משימה", "index.html#def-ripple"]], "c053": [["התפשטות השפעה וחשיפת משימה", "index.html#def-ripple"]], "c058": [["אות חלש", "index.html#def-weak-signal"]], "c059": [["כרטיס המלצה", "index.html#def-recommendation-card"]], "c060": [["כרטיס משימה", "index.html#def-mission-card"]], "c061": [["כרטיס ראייה", "index.html#def-evidence-card"]], "c063": [["למידה בלולאה יחידה ובלולאה כפולה", "index.html#def-learning-loops"]], "c065": [["לקח", "index.html#def-lesson"]], "c066": [["אות חלש", "index.html#def-weak-signal"]], "c070": [["מבחן סגירה", "index.html#def-closure-test"]], "c072": [["זמן כפול (מודל דו-זמני)", "index.html#def-bitemporal"]], "c073": [["מודל המציאות", "index.html#def-reality-model"]], "c078": [["רמות ביסוס של מוכנות", "index.html#def-substantiation"]], "c079": [["מוכנות נדרשת", "index.html#def-required-readiness"]], "c083": [["מחזור החיים ושני מצבי הפעולה", "index.html#def-lifecycle-modes"]], "c084": [["פער מוכנות", "index.html#def-readiness-gap"], ["פעולה מתקנת", "index.html#def-corrective-action"]], "c085": [["ראייה", "index.html#def-evidence"]], "c086": [["מחזור החיים ושני מצבי הפעולה", "index.html#def-lifecycle-modes"]], "c088": [["מטלה קריטית", "index.html#def-critical-task"]], "c092": [["משולש איכות הראיות", "index.html#def-evidence-quality"]], "c093": [["מנגנוני שכבה 1", "template-library.html#def-layer1-mechanisms"]], "c095": [["מודל המציאות", "index.html#def-reality-model"]], "c097": [["אימות", "creation.html#def-verification"], ["לקח", "index.html#def-lesson"]], "c100": [["הערכת מוכנות", "index.html#def-assessment"], ["פער מוכנות", "index.html#def-readiness-gap"]], "c103": [["משולש איכות הראיות", "index.html#def-evidence-quality"]], "c104": [["שכבה תפקודית", "index.html#def-layer"], ["משימה", "index.html#def-mission"]], "c107": [["השערה", "index.html#def-hypothesis"]], "c108": [["ניתוח לפני כשל", "pre-mortem.html#def-pre-mortem"]], "c109": [["תרחיש ותרחיש קיצון", "index.html#def-scenario"]], "c114": [["נקודת שבירה ומרווח מוכנות", "index.html#def-breaking-point"]], "c117": [["סוגי דרישות", "index.html#def-req-types"]], "c118": [["סוכן AI", "index.html#def-ai-agent"]], "c121": [["סיווג E / I / U", "index.html#def-eiu"]], "c122": [["מנוע סימולציה אדפטיבית", "adaptive-simulation.html#def-adaptive-simulation"]], "c123": [["סף", "index.html#def-threshold"]], "c124": [["ספריית התבניות", "template-library.html#def-template-library"]], "c128": [["אתגור מובנה", "index.html#def-challenge"]], "c129": [["AI Critical Challenger", "ai-agents.html#def-agent-ai-critical-challenger"]], "c130": [["עץ דרישות", "index.html#def-req-tree"]], "c131": [["עקיבות מלאה", "index.html#def-traceability"]], "c132": [["החלטה אנושית", "index.html#def-decision"]], "c133": [["שמונה עקרונות המודל", "index.html#def-principles"]], "c136": [["פער ראיות", "index.html#def-evidence-gap"], ["פער מוכנות", "index.html#def-readiness-gap"]], "c137": [["אתגור מובנה", "index.html#def-challenge"]], "c144": [["רמות ביסוס של מוכנות", "index.html#def-substantiation"]], "c146": [["התערבות", "index.html#def-intervention"], ["שרשרת כשל", "index.html#def-failure-chain"]], "c147": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"], ["גורמים קשים וגורמים רכים", "index.html#def-soft-factors"]], "c148": [["שכבה תפקודית", "index.html#def-layer"]], "c149": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"]], "c150": [["שכבה תפקודית", "index.html#def-layer"], ["אימות", "creation.html#def-verification"]], "c151": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"], ["סוכן AI", "index.html#def-ai-agent"]], "c152": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"]], "c153": [["שכבה תפקודית", "index.html#def-layer"], ["התערבות", "index.html#def-intervention"], ["החלטה אנושית", "index.html#def-decision"]], "c154": [["שכבה תפקודית", "index.html#def-layer"], ["הערכת מוכנות", "index.html#def-assessment"]], "c155": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"], ["אונטולוגיה משימתית ותשתית הידע", "index.html#def-ontology"]], "c156": [["שכבה תפקודית", "index.html#def-layer"], ["שרשרת כשל", "index.html#def-failure-chain"]], "c157": [["שכבה תפקודית", "index.html#def-layer"], ["ראייה", "index.html#def-evidence"]], "c158": [["שכבה תפקודית", "index.html#def-layer"], ["תרחיש ותרחיש קיצון", "index.html#def-scenario"]], "c159": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"]], "c160": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"]], "c161": [["שכבה רוחבית ושכבת-על", "index.html#def-cross-layer"], ["עקיבות מלאה", "index.html#def-traceability"]], "c164": [["התערבות", "index.html#def-intervention"]], "c165": [["שער איכות", "index.html#def-quality-gate"]], "c166": [["מבחן סגירה", "index.html#def-closure-test"]], "c168": [["שרשרת כשל", "index.html#def-failure-chain"], ["מחסום", "index.html#def-barrier"]], "c172": [["לקח", "index.html#def-lesson"]], "c176": [["תרחיש ייחוס", "index.html#def-ref-scenario"]]};

/* ---------------- helpers ---------------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const HEB = /[֐-׿]/;
const title = c => c.he || c.en;
const other = c => (c.he && c.en ? c.en : '');
const firstSentence = s => (s.split('\n')[0].match(/^.*?[.!?](\s|$)/) || [s])[0];
const bidi = s => HEB.test(s) ? esc(s) : `<span class="ltr">${esc(s)}</span>`;
const link = id => `<a href="#/concept/${id}">${bidi(title(byId[id]))}</a>`;
const domChip = c => `<span class="chip">${esc(DOM[c.domain].he)}</span>`;
const flags = c => (c.inferred ? '<span class="chip flag" title="הסבר מקצועי כללי שהושלם, לא מתוך המסמכים">◇ הושלם</span>' : '')
  + (c.toVerify ? '<span class="chip flag">לבדיקה</span>' : '');
const store = {
  get(k, d) { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};

/* ---------------- text normalisation (Hebrew-aware) ---------------- */
const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
function normalize(s) {
  return s.toLowerCase()
    .replace(/[֑-ׇ]/g, '')            // niqqud & cantillation
    .replace(/[״"׳'`]/g, '')
    .replace(/[ךםןףץ]/g, m => FINALS[m])
    .replace(/[־–—\-_/\\|.,;:()[\]{}!?«»“”@#+=*&^%$~<>⇐≠]+/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function stem(t) {
  if (HEB.test(t)) {
    if (t.length > 4 && /(ים|ות)$/.test(t)) t = t.slice(0, -2);
    else if (t.length > 3 && /[הת]$/.test(t)) t = t.slice(0, -1);
    return t;
  }
  if (t.length > 4 && t.endsWith('ies')) return t.slice(0, -3) + 'y';
  if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss')) return t.slice(0, -1);
  return t;
}
const STOP = new Set(('של את על עם אל גם כי אם או לא כל זה זו זאת הוא היא הם הן אני אנחנו אתה יש אין מה מי איך למה מתי איפה כמה ' +
  'כש כאשר אבל רק עוד כבר יותר פחות מאוד הרבה מדי אחד אחת שלא שאין שיש בין לפי כדי בלי אחרי לפני תוך עד ' +
  'קורה עושים עושה צריך צריכים אפשר המערכת מערכת דבר דברים ' +
  'the a an of to in on for and or is are be how what why when do does i we it with from by that this not').split(' ').map(w => w.replace(/[ךםןףץ]/g, m => FINALS[m])));
const tokens = s => normalize(s).split(' ').filter(Boolean);
const qTokens = s => { const t = tokens(s); const f = t.filter(w => !STOP.has(w) && w.length > 1); return f.length ? f : t; };
/* query-side variants: strip up to two Hebrew prefix letters (ו ה ב ל מ ש כ) */
function variants(t) {
  const out = new Set([stem(t)]);
  if (HEB.test(t)) {
    let x = t;
    for (let i = 0; i < 2 && x.length > 3 && /^[והבלמשכ]/.test(x); i++) { x = x.slice(1); out.add(stem(x)); }
  }
  return [...out];
}

/* ---------------- lexical index (weighted BM25) ---------------- */
const FIELD_W = { label: 4, alt: 2.5, def: 1 };
const lex = (() => {
  const docs = C.map(c => {
    const tf = new Map(); let len = 0;
    const add = (text, w) => { for (const t of tokens(text)) { const s = stem(t); tf.set(s, (tf.get(s) || 0) + w); len += w; } };
    add([c.he, c.en].join(' '), FIELD_W.label);
    add([...(c.heAlt || []), ...(c.enAlt || [])].join(' '), FIELD_W.alt);
    add(c.definition, FIELD_W.def);
    const labelsNorm = [c.he, c.en, ...(c.heAlt || []), ...(c.enAlt || [])].filter(Boolean).map(normalize);
    return { id: c.id, tf, len, labelsNorm };
  });
  const df = new Map();
  docs.forEach(d => d.tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)));
  const avg = docs.reduce((a, d) => a + d.len, 0) / docs.length;
  const vocab = [...df.keys()];
  return { docs, df, avg, vocab, N: docs.length };
})();

function lexicalSearch(q, limit = 50) {
  const qt = qTokens(q); if (!qt.length) return [];
  const nq = normalize(q);
  const k1 = 1.2, b = 0.75;
  const res = [];
  for (const d of lex.docs) {
    let score = 0; const matched = new Set();
    qt.forEach((t, i) => {
      const isLast = i === qt.length - 1;
      let best = 0;
      for (const v of variants(t)) {
        // exact stem
        if (d.tf.has(v)) best = Math.max(best, bm25(d, v));
        // prefix match (partial words / autocomplete), weaker
        if (v.length >= 3) for (const [term] of d.tf) {
          if (term !== v && term.startsWith(v)) best = Math.max(best, bm25(d, term) * (isLast ? 0.7 : 0.45));
        }
      }
      if (best > 0) { score += best; matched.add(t); }
    });
    if (!score) continue;
    // phrase / label bonuses
    for (const l of d.labelsNorm) {
      if (l === nq) score += 25; else if (l.startsWith(nq)) score += 12; else if (l.includes(nq)) score += 6;
    }
    score *= 0.5 + 0.5 * (matched.size / qt.length);  // reward covering all query words
    res.push({ id: d.id, score, matched: [...matched] });
  }
  function bm25(d, t) {
    const n = lex.df.get(t) || 0, f = d.tf.get(t) || 0;
    const idf = Math.log(1 + (lex.N - n + 0.5) / (n + 0.5));
    return idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / lex.avg));
  }
  return res.sort((a, b) => b.score - a.score).slice(0, limit);
}

/* ---------------- semantic index ---------------- */
const vecs = (() => {
  // one vector per passage (label, definition sentence, paraphrase); owner[i] = concept index
  const bin = atob(EMB.b64); const n = EMB.owner.length, dim = EMB.dim;
  const raw = new Int8Array(bin.length); for (let i = 0; i < bin.length; i++) raw[i] = (bin.charCodeAt(i) << 24) >> 24;
  const out = [];
  for (let i = 0; i < n; i++) {
    const v = new Float32Array(dim); let s = 0;
    for (let j = 0; j < dim; j++) { v[j] = raw[i * dim + j] / EMB.scale; s += v[j] * v[j]; }
    s = Math.sqrt(s); for (let j = 0; j < dim; j++) v[j] /= s;
    out.push({ id: EMB.ids[EMB.owner[i]], v });
  }
  return out;
})();

const model = { state: 'idle', progress: 0, pipe: null, error: null, listeners: new Set() };
const notify = () => model.listeners.forEach(f => f());
async function loadModel() {
  if (model.state === 'ready' || model.state === 'loading') return;
  model.state = 'loading'; notify();
  try {
    const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1');
    env.allowLocalModels = false;
    const files = {};
    model.pipe = await pipeline('feature-extraction', EMB.model, {
      dtype: 'q8',
      progress_callback: p => {
        if (p.status === 'progress' && p.total) {
          files[p.file] = [p.loaded, p.total];
          const [l, t] = Object.values(files).reduce((a, [x, y]) => [a[0] + x, a[1] + y], [0, 0]);
          model.progress = t ? l / t : 0; notify();
        }
      },
    });
    model.state = 'ready'; store.set('mrfps.model', 'on');
  } catch (e) {
    console.error(e); model.state = 'error'; model.error = String(e.message || e);
  }
  notify();
}
async function semanticSearch(q, limit = 50) {
  const out = await model.pipe('query: ' + q, { pooling: 'mean', normalize: true });
  const qv = out.data;
  const best = new Map();                       // concept score = its best-matching passage
  for (const { id, v } of vecs) {
    let s = 0; for (let j = 0; j < v.length; j++) s += v[j] * qv[j];
    if (!best.has(id) || s > best.get(id)) best.set(id, s);
  }
  return [...best.entries()].map(([id, score]) => ({ id, score })).sort((a, b) => b.score - a.score).slice(0, limit);
}
function rrf(lists, k = 60) {
  const m = new Map();
  lists.forEach(list => list.forEach((r, i) => m.set(r.id, (m.get(r.id) || 0) + 1 / (k + i + 1))));
  return [...m.entries()].map(([id, score]) => ({ id, score })).sort((a, b) => b.score - a.score);
}

/* ---------------- router ---------------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '') || 'glossary';
  const [path, qs] = h.split('?');
  const params = new URLSearchParams(qs || '');
  const [view, arg] = path.split('/');
  document.querySelectorAll('.tabs a').forEach(a =>
    a.classList.toggle('on', a.dataset.tab === (view === 'concept' ? 'thesaurus' : view)));
  model.listeners.clear();
  if (view === 'concept' && byId[arg]) return renderThesaurus(arg);
  if (view === 'thesaurus') return renderThesaurus(params.get('c'));
  if (view === 'search') return renderSearch(params.get('q') || '', params.get('mode'));
  return renderGlossary();
}
window.addEventListener('hashchange', () => { trackNav(); route(); if (!location.hash.startsWith('#/search')) window.scrollTo(0, 0); });

/* embed bar: "back" (Google Sites has no back button inside the frame) + "open full screen" */
const navStack = [location.hash];
const backBtn = document.getElementById('backBtn'), fullLink = document.getElementById('fullLink');
function trackNav() {
  const h = location.hash;
  if (navStack.length > 1 && navStack[navStack.length - 2] === h) navStack.pop();
  else if (navStack[navStack.length - 1] !== h) navStack.push(h);
  updateEmbedBar();
}
function updateEmbedBar() {
  backBtn.hidden = navStack.length < 2;
  fullLink.href = './?embed=0' + location.hash;
}
backBtn.onclick = () => history.back();
updateEmbedBar();

/* ---------------- 1. glossary A–Z ---------------- */
function renderGlossary() {
  const lang = store.get('mrfps.lang', 'he');
  const dom = store.get('mrfps.dom', '');
  const key = c => lang === 'he' ? c.he : c.en;
  const list = C.filter(c => key(c) && (!dom || c.domain === dom))
    .sort((a, b) => normalize(key(a)).localeCompare(normalize(key(b)), lang));
  const letterOf = s => { const ch = normalize(s)[0] || '#'; return lang === 'he' ? (HEB.test(ch) ? ch : '#') : (/[a-z]/.test(ch) ? ch.toUpperCase() : '#'); };
  const groups = new Map();
  list.forEach(c => { const L = letterOf(key(c)); if (!groups.has(L)) groups.set(L, []); groups.get(L).push(c); });
  const alphabet = lang === 'he' ? 'אבגדהוזחטיכלמנסעפצקרשת'.split('') : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  if (groups.has('#')) alphabet.push('#');

  $app.innerHTML = `
    <div class="page-head">
      <div><h1>מילון א–ב</h1><p>${list.length} מושגים · ${lang === 'he' ? 'סדר אלפביתי עברי' : 'English A–Z'}</p></div>
      <div class="controls">
        <div class="seg" role="group" aria-label="שפת המיון">
          <button data-lang="he" class="${lang === 'he' ? 'on' : ''}">עברית א–ת</button>
          <button data-lang="en" class="${lang === 'en' ? 'on' : ''}">English A–Z</button>
        </div>
        <select id="domSel" aria-label="סינון לפי תחום">
          <option value="">כל התחומים</option>
          ${Object.entries(DOM).map(([k, d]) => `<option value="${k}" ${k === dom ? 'selected' : ''}>${esc(d.he)}</option>`).join('')}
        </select>
      </div>
    </div>
    <nav class="letters" dir="${lang === 'he' ? 'rtl' : 'ltr'}">
      ${alphabet.map(L => groups.has(L) ? `<a href="javascript:void 0" data-jump="${L}">${L}</a>` : `<span>${L}</span>`).join('')}
    </nav>
    ${[...groups.entries()].sort((a, b) => alphabet.indexOf(a[0]) - alphabet.indexOf(b[0])).map(([L, cs]) => `
      <section class="letter-group" dir="${lang === 'he' ? 'rtl' : 'ltr'}">
        <h2 id="L-${L}">${L}</h2>
        <div class="entries">
          ${cs.map(c => `
            <a class="entry" href="#/concept/${c.id}" dir="rtl">
              <div class="entry-title">${bidi(key(c))}</div>
              <div class="entry-other">${bidi(lang === 'he' ? (c.en || '') : (c.he || ''))}</div>
              <div class="entry-def">${esc(firstSentence(c.definition))}</div>
              <div style="margin-top:6px">${domChip(c)}${flags(c)}</div>
            </a>`).join('')}
        </div>
      </section>`).join('')}`;
  $app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { store.set('mrfps.lang', b.dataset.lang); renderGlossary(); });
  $app.querySelector('#domSel').onchange = e => { store.set('mrfps.dom', e.target.value); renderGlossary(); };
  $app.querySelectorAll('[data-jump]').forEach(a => a.onclick = () => document.getElementById('L-' + a.dataset.jump).scrollIntoView({ behavior: 'smooth' }));
}

/* ---------------- concept card (shared) ---------------- */
function pathsToRoot(id, seen = new Set()) {
  const c = byId[id];
  if (!c.broader.length || seen.has(id)) return [[id]];
  seen.add(id);
  return c.broader.flatMap(b => pathsToRoot(b, new Set(seen)).map(p => [...p, id]));
}
function conceptHTML(c) {
  const relList = (ids, empty = 'אין') => ids.length ? `<ul>${ids.map(id => `<li>${link(id)}</li>`).join('')}</ul>` : `<div class="none">${empty}</div>`;
  const crumbs = pathsToRoot(c.id).map(p =>
    `<div><a href="#/thesaurus?c=">${esc(DOM[byId[p[0]].domain].he)}</a> › ${p.slice(0, -1).map(link).join(' › ')}${p.length > 1 ? ' › ' : ''}<b>${bidi(title(c))}</b></div>`).join('');
  return `
  <article class="concept">
    <div class="crumbs">${crumbs}</div>
    <h1>${bidi(title(c))}</h1>
    ${other(c) ? `<div class="en-label ltr" dir="ltr" style="display:block;text-align:right">${esc(other(c))}</div>` : ''}
    ${[...(c.heAlt || []), ...(c.enAlt || [])].length ? `<div class="alts">שמות נוספים: ${[...(c.heAlt || []), ...(c.enAlt || [])].map(bidi).join(' · ')}</div>` : ''}
    <div>${domChip(c)}${flags(c)}<span class="chip">${c.part === 'he' ? 'חלק א׳ – עברית' : 'חלק ב׳ – אנגלית, כלים וראשי תיבות'}</span></div>
    <div class="def">${c.definition.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
    ${(EXT_DEF[c.id] || []).length ? `<div class="ext-row"><span class="lbl">הגדרה מורחבת:</span>${EXT_DEF[c.id].map(([l, u]) => `<a class="ext-def" href="${EXT_BASE}${u}" target="_blank" rel="noopener" title="${esc(l)} – ההגדרה המורחבת באתר מושגי השלד והנתונים של MRFPS">${esc(l)} ↗</a>`).join('')}</div>` : ''}
    <div class="rels">
      <div class="rel"><h3><i style="background:var(--bt)"></i>מושג רחב (BT)</h3>${relList(c.broader, 'מושג־על בתחום')}</div>
      <div class="rel"><h3><i style="background:var(--nt)"></i>מושגים צרים (NT)</h3>${relList(c.narrower)}</div>
      <div class="rel"><h3><i style="background:var(--rt)"></i>מושגים קשורים (RT)</h3>${relList(c.related)}</div>
      <div class="rel"><h3><i style="background:var(--sim)"></i>מוזכרים בהגדרה</h3>${relList(c.mentions)}
      </div>
      <div class="rel"><h3><i style="background:var(--sim)"></i>קרובים במשמעות</h3>
        <ul>${c.similar.map(([id, s]) => `<li>${link(id)}<span class="score">${s.toFixed(2)}</span></li>`).join('')}</ul>
        <div class="auto-note">חושב אוטומטית ממודל שיכון רב־לשוני</div>
      </div>
    </div>
    ${c.sources.length ? `<div class="sources" style="margin-top:18px">מקורות:<ul>${c.sources.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
  </article>`;
}

/* ---------------- 2. thesaurus ---------------- */
/* small "extended definition" button next to a concept in the thesaurus tree */
const extMini = id => (EXT_DEF[id] || []).length
  ? `<a class="ext-mini" href="${EXT_BASE}${EXT_DEF[id][0][1]}" target="_blank" rel="noopener" title="הגדרה מורחבת: ${esc(EXT_DEF[id][0][0])} – באתר מושגי השלד והנתונים של MRFPS" onclick="event.stopPropagation()">הגדרה מורחבת ↗</a>` : '';
function renderThesaurus(cid) {
  const roots = {};
  C.filter(c => !c.broader.length).forEach(c => (roots[c.domain] ||= []).push(c.id));
  const sortIds = ids => [...ids].sort((a, b) => normalize(title(byId[a])).localeCompare(normalize(title(byId[b])), 'he'));
  const openSet = new Set();
  if (cid) pathsToRoot(cid).forEach(p => p.forEach(x => openSet.add(x)));
  const node = (id, depth = 0) => {
    const c = byId[id]; const cur = id === cid ? 'cur' : '';
    if (!c.narrower.length) return EXT_DEF[id]
      ? `<div class="leaf-row"><a class="leaf ${cur}" href="#/concept/${id}" data-label="${esc(normalize([c.he, c.en].join(' ')))}">${bidi(title(c))}</a>${extMini(id)}</div>`
      : `<a class="leaf ${cur}" href="#/concept/${id}" data-label="${esc(normalize([c.he, c.en].join(' ')))}">${bidi(title(c))}</a>`;
    return `<details ${openSet.has(id) && id !== cid ? 'open' : ''} ${id === cid ? 'open' : ''}>
      <summary class="${cur}" data-label="${esc(normalize([c.he, c.en].join(' ')))}"><a href="#/concept/${id}">${bidi(title(c))}</a><span class="count">${c.narrower.length}</span>${extMini(id)}</summary>
      <div class="kids">${depth > 6 ? '' : sortIds(c.narrower).map(k => node(k, depth + 1)).join('')}</div></details>`;
  };
  const curDom = cid ? byId[cid].domain : null;
  const tree = Object.keys(DOM).filter(d => roots[d]).map(d => `
    <details class="dom" ${cid && pathsToRoot(cid).some(p => byId[p[0]].domain === d) ? 'open' : ''}>
      <summary>${esc(DOM[d].he)} <span class="count">${C.filter(c => c.domain === d).length}</span></summary>
      <div class="kids">${sortIds(roots[d]).map(id => node(id)).join('')}</div>
    </details>`).join('');

  const right = cid ? `${graphHTML(byId[cid])}${conceptHTML(byId[cid])}` : overviewHTML();
  $app.innerHTML = `
    <div class="page-head"><div><h1>תזאורוס</h1>
      <p>היררכיה לפי תחומים · מושג רחב / צר / קשור · ${C.reduce((a, c) => a + c.broader.length, 0)} קשרי היררכיה, ${C.reduce((a, c) => a + c.related.length, 0) / 2} קשרי "קשור ל"</p></div></div>
    <div class="thes">
      <aside class="tree"><input class="tree-filter" placeholder="סינון העץ…" aria-label="סינון העץ">${tree}</aside>
      <section>${right}</section>
    </div>`;
  const f = $app.querySelector('.tree-filter');
  f.oninput = () => {
    const q = normalize(f.value);
    $app.querySelectorAll('.tree details').forEach(d => { if (q) d.open = true; });
    $app.querySelectorAll('.tree .leaf, .tree summary[data-label]').forEach(el => {
      const hit = !q || el.dataset.label.includes(q);
      (el.closest('.leaf-row') || el).style.opacity = hit ? 1 : .3;
    });
  };
  const curEl = $app.querySelector('.tree .cur');
  if (curEl) curEl.scrollIntoView({ block: 'center' });
}
function overviewHTML() {
  return `<div class="dom-overview">${Object.entries(DOM).map(([k, d]) => {
    const cs = C.filter(c => c.domain === k);
    const top = cs.filter(c => !c.broader.length || c.narrower.length).slice(0, 8);
    return `<div class="dom-card"><h3>${esc(d.he)}</h3><div class="en">${esc(d.en)}</div>
      <div style="margin:6px 0;color:var(--ink-3);font-size:13px">${cs.length} מושגים</div>
      <div>${top.map(c => link(c.id)).join(' · ')}</div></div>`;
  }).join('')}</div>`;
}

/* ego-network SVG: BT on top, NT at the bottom, RT on the sides, similar faded */
function graphHTML(c) {
  const W = 680;
  const bt = c.broader.slice(0, 3), nt = c.narrower.slice(0, 8);
  const side = [...c.related.slice(0, 6).map(id => [id, 'rt']), ...c.similar.slice(0, 4).filter(([id]) => !c.related.includes(id)).map(([id]) => [id, 'sim'])].slice(0, 8);
  const sideH = Math.max(1, Math.ceil(side.length / 2)) * 44;
  const top = bt.length ? 80 : 20, ntRows = Math.ceil(nt.length / 4);
  const H = top + sideH + (ntRows ? ntRows * 44 + 40 : 20);
  const cx = W / 2, cy = top + sideH / 2;
  const nodes = [{ id: c.id, x: cx, y: cy, kind: 'center' }];
  const row = (ids, y, kind) => ids.forEach((id, i) => nodes.push({ id, kind, x: (W / (ids.length + 1)) * (i + 1), y }));
  row(bt, 30, 'bt');
  for (let r = 0; r < ntRows; r++) row(nt.slice(r * 4, r * 4 + 4), top + sideH + 40 + r * 44, 'nt');
  side.forEach(([id, kind], i) => {
    const right = i % 2 === 0, k = Math.floor(i / 2), n = Math.ceil(side.length / 2);
    nodes.push({ id, kind, x: right ? W - 105 : 105, y: cy + (k - (n - 1) / 2) * 44 });
  });
  const color = { bt: 'var(--bt)', nt: 'var(--nt)', rt: 'var(--rt)', sim: 'var(--sim)' };
  const dash = { bt: '', nt: '', rt: '6 4', sim: '2 4' };
  const trunc = s => s.length > 22 ? s.slice(0, 21) + '…' : s;
  const edges = nodes.slice(1).map(n => `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${color[n.kind]}" stroke-width="${n.kind === 'sim' ? 1.2 : 2}" stroke-dasharray="${dash[n.kind]}" opacity="${n.kind === 'sim' ? .7 : 1}"/>`).join('');
  const boxes = nodes.map(n => {
    const label = trunc(title(byId[n.id])); const w = Math.max(80, label.length * 7.6 + 24);
    return `<a href="#/concept/${n.id}"><g class="n ${n.kind}" transform="translate(${n.x},${n.y})">
      <rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="15" ${n.kind !== 'center' ? `style="stroke:${color[n.kind]}"` : ''}/>
      <text text-anchor="middle" dominant-baseline="central" ${HEB.test(label) ? 'direction="rtl"' : ''} ${n.kind === 'sim' ? 'opacity=".75"' : ''}>${esc(label)}</text></g></a>`;
  }).join('');
  return `<div class="graph-wrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="מפת קשרים של ${esc(title(c))}">${edges}${boxes}</svg>
    <div class="legend"><span><i style="border-color:var(--bt)"></i>רחב (BT)</span><span><i style="border-color:var(--nt)"></i>צר (NT)</span>
    <span><i style="border-color:var(--rt);border-top-style:dashed"></i>קשור (RT)</span><span><i style="border-color:var(--sim);border-top-style:dotted"></i>קרוב במשמעות (אוטומטי)</span></div></div>`;
}

/* ---------------- 3. search ---------------- */
const EXAMPLES = [
  'עובד יחיד מחזיק את כל הידע על המערכת',
  'הצ׳אטבוט נותן תשובות לא נכונות בביטחון',
  'המידע במאגר כבר לא עדכני',
  'לשמור מסמכים כך שאף אחד לא יוכל לשנות אותם',
  'how to merge keyword and vector results',
  'כולם מסכימים ואף אחד לא מערער',
];
let searchSeq = 0;
function renderSearch(q, modeParam) {
  const mode = modeParam || store.get('mrfps.mode', 'hybrid');
  $app.innerHTML = `
    <div class="page-head"><div><h1>חיפוש סמנטי</h1><p>חיפוש לפי משמעות, בעברית או באנגלית, גם בלי לדעת את שם המונח</p></div>
      <div class="controls"><div class="seg" role="group" aria-label="סוג החיפוש">
        <button data-mode="hybrid" class="${mode === 'hybrid' ? 'on' : ''}">היברידי</button>
        <button data-mode="semantic" class="${mode === 'semantic' ? 'on' : ''}">סמנטי</button>
        <button data-mode="lexical" class="${mode === 'lexical' ? 'on' : ''}">מילולי</button>
      </div></div></div>
    <form class="search-box" id="sform"><input id="sq" type="search" value="${esc(q)}" placeholder="תארו במילים שלכם מה אתם מחפשים…" autocomplete="off" aria-label="שאילתת חיפוש"><button>חיפוש</button></form>
    <div class="examples"><span style="color:var(--ink-3);font-size:14px">נסו:</span>${EXAMPLES.map(e => `<button type="button" data-ex="${esc(e)}">${bidi(e)}</button>`).join('')}</div>
    <div id="mstatus"></div>
    <div class="results" id="results"></div>
    <div class="explain"><b>איך זה עובד:</b> החיפוש המילולי (BM25) מנרמל עברית – מסיר ניקוד, תחיליות (ו, ה, ב, ל, מ, ש, כ) וסיומות רבים – ומחפש בשמות המונחים ובהגדרות.
      החיפוש הסמנטי ממיר את השאלה לווקטור בעזרת המודל הרב־לשוני <span class="ltr">multilingual-e5-small</span>, שרץ בדפדפן עצמו באמצעות <span class="ltr">Transformers.js</span>, ומשווה אותו לווקטורים שחושבו מראש לכל מושג (דמיון קוסינוס).
      במצב היברידי שתי רשימות התוצאות ממוזגות בשיטת <span class="ltr">RRF</span>. כל אלה הם מושגים מתוך המילון עצמו.</div>`;
  const input = $app.querySelector('#sq');
  const setQ = v => { history.replaceState(null, '', `${location.search}#/search?q=${encodeURIComponent(v)}${modeParam ? '&mode=' + mode : ''}`); navStack[navStack.length - 1] = location.hash; updateEmbedBar(); run(v); };
  $app.querySelector('#sform').onsubmit = e => { e.preventDefault(); setQ(input.value); };
  let t; input.oninput = () => { clearTimeout(t); t = setTimeout(() => setQ(input.value), 250); };
  $app.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { input.value = b.dataset.ex; setQ(b.dataset.ex); });
  $app.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { store.set('mrfps.mode', b.dataset.mode); location.hash = `#/search?q=${encodeURIComponent(input.value)}`; });

  const status = $app.querySelector('#mstatus');
  const drawStatus = () => {
    if (mode === 'lexical') { status.innerHTML = ''; return; }
    if (model.state === 'ready') status.innerHTML = `<div class="model-status ok">✓ המודל הסמנטי פעיל (רץ מקומית בדפדפן)</div>`;
    else if (model.state === 'loading') status.innerHTML = `<div class="model-status">טוען את המודל הסמנטי… (כ־118MB בפעם הראשונה, אחר כך מהמטמון) <div class="bar"><div style="width:${Math.round(model.progress * 100)}%"></div></div> ${Math.round(model.progress * 100)}% · בינתיים מוצגות תוצאות מילוליות</div>`;
    else if (model.state === 'error') status.innerHTML = `<div class="model-status err">טעינת המודל נכשלה (${esc(model.error)}). מוצגות תוצאות מילוליות בלבד. פתחו את האתר דרך שרת מקומי ובחיבור לאינטרנט.</div>`;
    else status.innerHTML = `<div class="model-status">החיפוש הסמנטי מוריד מודל של כ־118MB פעם אחת. <button type="button" id="loadM" class="seg" style="padding:4px 12px">הפעלה</button></div>`;
    const b = status.querySelector('#loadM'); if (b) b.onclick = loadModel;
  };
  model.listeners.add(() => { drawStatus(); if (model.state === 'ready' || model.state === 'error') run(input.value); });
  drawStatus();
  if (mode !== 'lexical' && model.state === 'idle' && (store.get('mrfps.model') === 'on' || q)) loadModel();

  async function run(query) {
    const my = ++searchSeq; const out = $app.querySelector('#results'); if (!out) return;
    query = query.trim();
    if (!query) { out.innerHTML = `<div class="empty">הקלידו שאלה או מונח, או בחרו אחת מהדוגמאות</div>`; return; }
    if (mode !== 'lexical' && model.state === 'idle') loadModel();
    const L = mode === 'semantic' ? [] : lexicalSearch(query);
    let S = [];
    if (mode !== 'lexical' && model.state === 'ready') S = await semanticSearch(query);
    if (my !== searchSeq) return;
    let list;
    if (mode === 'lexical' || !S.length) list = L;
    else if (mode === 'semantic') list = S;
    else list = rrf([L.slice(0, 30), S.slice(0, 30)]);
    const lexMap = new Map(L.map((r, i) => [r.id, { ...r, rank: i }]));
    const semMap = new Map(S.map((r, i) => [r.id, { ...r, rank: i }]));
    list = list.slice(0, 20);
    if (!list.length) { out.innerHTML = `<div class="empty">לא נמצאו התאמות מילוליות${mode !== 'lexical' && model.state !== 'ready' ? ' · הפעילו את המודל הסמנטי כדי לחפש לפי משמעות' : ''}</div>`; return; }
    const terms = qTokens(query).flatMap(variants).filter(t => t.length >= 3);
    out.innerHTML = list.map(r => {
      const c = byId[r.id]; const lx = lexMap.get(r.id), sm = semMap.get(r.id);
      const why = (lx ? `<span class="chip">התאמה מילולית${lx.matched.length ? ': ' + lx.matched.map(esc).join(', ') : ''}</span>` : '')
        + (sm ? `<span class="chip accent">קרבה סמנטית ${sm.score.toFixed(2)}${sm.rank < 3 ? ' · מהקרובות ביותר' : ''}</span>` : '');
      const ext = EXT_DEF[c.id] || [];
      return `<div class="result-item${ext.length ? ' has-ext' : ''}"><a class="result" href="#/concept/${c.id}">
        <div class="entry-title">${highlight(title(c), terms)} ${other(c) ? `<span class="entry-other">· ${bidi(other(c))}</span>` : ''}</div>
        <div class="entry-def">${highlight(firstSentence(c.definition), terms)}</div>
        <div class="why">${domChip(c)}${why}</div></a>${ext.length ? `<div class="ext-row"><span class="lbl">הגדרה מורחבת:</span>${ext.map(([l, u]) => `<a class="ext-def" href="${EXT_BASE}${u}" target="_blank" rel="noopener" title="${esc(l)} – ההגדרה המורחבת באתר מושגי השלד והנתונים של MRFPS">${esc(l)} ↗</a>`).join('')}</div>` : ''}</div>`;
    }).join('');
  }
  run(q);
  input.focus();
}
function highlight(text, terms) {
  let h = esc(text);
  if (!terms.length) return bidi(text) === esc(text) ? h : `<span class="ltr">${h}</span>`;
  const re = new RegExp(`(${terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return h.replace(re, '<mark>$1</mark>');
}

/* ---------------- quick search (header) ---------------- */
(() => {
  const inp = document.getElementById('quickInput'), box = document.getElementById('quickList'), form = document.getElementById('quickForm');
  let sel = -1, items = [];
  const draw = () => {
    const q = inp.value.trim();
    if (!q) { box.hidden = true; return; }
    items = lexicalSearch(q, 8);
    box.innerHTML = items.map((r, i) => `<a href="#/concept/${r.id}" class="${i === sel ? 'sel' : ''}">${bidi(title(byId[r.id]))}${other(byId[r.id]) ? `<small>${bidi(other(byId[r.id]))}</small>` : ''}</a>`).join('')
      + `<a href="#/search?q=${encodeURIComponent(q)}"><b>חיפוש סמנטי:</b> "${esc(q)}"</a>`;
    box.hidden = false;
  };
  inp.oninput = () => { sel = -1; draw(); };
  inp.onkeydown = e => {
    if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, items.length); draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, -1); draw(); e.preventDefault(); }
    if (e.key === 'Escape') box.hidden = true;
  };
  form.onsubmit = e => {
    e.preventDefault();
    location.hash = sel >= 0 && items[sel] ? `#/concept/${items[sel].id}` : `#/search?q=${encodeURIComponent(inp.value)}`;
    box.hidden = true; inp.value = ''; inp.blur();
  };
  box.addEventListener('click', () => { box.hidden = true; inp.value = ''; });
  document.addEventListener('click', e => { if (!form.contains(e.target)) box.hidden = true; });
})();

route();
