/* Core: data registry, storage, TTS, helpers. Loaded before data files. */
window.SETS = [];
window.DECKS = [];
window.ROADMAP = [];
window.GROUPS = {
  p1: { name: 'Part 1 – Mô tả tranh (kỹ năng)', kind: 'listen' },
  p2: { name: 'Part 2 – Hỏi đáp', kind: 'listen' },
  p3: { name: 'Part 3 – Hội thoại ngắn', kind: 'listen' },
  p4: { name: 'Part 4 – Bài nói ngắn', kind: 'listen' },
  grammar: { name: 'Grammar (Ngữ pháp)', kind: 'read' },
  vocab: { name: 'Vocabulary (Từ vựng)', kind: 'read' },
  p5: { name: 'Part 5 – Hoàn thành câu', kind: 'read' },
  p6: { name: 'Part 6 – Hoàn thành đoạn văn', kind: 'read' },
  p7: { name: 'Part 7 – Đọc hiểu', kind: 'read' }
};
function addSet(s) { SETS.push(s); }
function addDeck(d) { DECKS.push(d); }

/* ---------- storage ---------- */
const Store = (() => {
  const KEY = 'pttt_intro_v1';
  const blank = () => ({ q: {}, mistakes: {}, srs: {}, newDay: { d: 0, n: 0 }, days: {}, road: {}, settings: { rate: 0.95, newPerDay: 20, showP2Text: false } });
  let s;
  try { s = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { s = blank(); }
  s.settings = Object.assign(blank().settings, s.settings || {});
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  return {
    get: () => s, save,
    reset() { s = blank(); save(); },
    replace(obj) { s = Object.assign(blank(), obj); save(); },
    KEY
  };
})();

function today() { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
function bumpActivity(n, correct) {
  const s = Store.get(), t = today();
  const d = s.days[t] || (s.days[t] = { n: 0, c: 0 });
  d.n += n; d.c += correct; Store.save();
}
function streak() {
  const s = Store.get(); let t = today(), k = 0;
  if (!s.days[t]) t--; // today not yet studied: count until yesterday
  while (s.days[t]) { k++; t--; }
  return k;
}
function recordAnswer(qid, ok) {
  const s = Store.get();
  const r = s.q[qid] || (s.q[qid] = { c: 0, w: 0 });
  if (ok) r.c++; else r.w++;
  r.last = ok ? 1 : 0; r.t = Date.now();
  if (!ok) s.mistakes[qid] = { n: ((s.mistakes[qid] || {}).n || 0) + 1, t: Date.now() };
  bumpActivity(1, ok ? 1 : 0);
  Store.save();
}

/* ---------- helpers ---------- */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = i => 'ABCD'[i];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
/* Light markdown for explanations: **bold**, *italic* */
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); }

/* ---------- Text-to-speech ---------- */
const TTS = (() => {
  let voices = [];
  const femaleRe = /(female|samantha|victoria|karen|moira|tessa|zira|susan|serena|allison|ava|kate|fiona|veena|catherine|joanna|salli|kimberly|libby|sonia|natasha|jenny|aria|clara|emma|google us english|google uk english female)/i;
  const maleRe = /(male|daniel|alex|fred|david|mark|tom|oliver|aaron|arthur|gordon|james|lee|rishi|matthew|joey|ryan|guy|christopher|william|eric|google uk english male)/i;
  function load() { voices = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en[-_]/i.test(v.lang)); }
  if (window.speechSynthesis) { load(); speechSynthesis.onvoiceschanged = load; }
  function pick(kind) {
    if (!voices.length) load();
    const pref = v => (/en[-_](US|GB|AU|CA)/i.test(v.lang) ? 1 : 0) + (v.localService ? 0.5 : 0) + (/natural|neural|premium|enhanced/i.test(v.name) ? 2 : 0);
    let list = voices.filter(v => kind === 'W' ? femaleRe.test(v.name) && !/\bmale\b/i.test(v.name) : kind === 'M' ? maleRe.test(v.name) && !/female/i.test(v.name) : true);
    if (!list.length) list = voices;
    return list.sort((a, b) => pref(b) - pref(a))[0] || null;
  }
  let token = 0;
  function stop() { token++; if (window.speechSynthesis) speechSynthesis.cancel(); }
  /* segs: [{text, who:'M'|'W'|'N', pause:ms}] */
  function play(segs, onEnd) {
    if (!window.speechSynthesis) { alert('Trình duyệt không hỗ trợ đọc tiếng Anh (Text-to-Speech). Hãy dùng Chrome/Edge/Safari bản mới.'); return; }
    stop(); const my = ++token;
    const rate = Store.get().settings.rate || 0.95;
    const parts = [];
    segs.forEach(s => {
      // split long text into sentences (Chrome cuts long utterances)
      const chunks = String(s.text).match(/[^.!?]+[.!?]*["']?\s*/g) || [s.text];
      chunks.forEach((c, i) => parts.push({ text: c.trim(), who: s.who, pause: i === chunks.length - 1 ? (s.pause ?? 350) : 60 }));
    });
    let i = 0;
    const next = () => {
      if (my !== token) return;
      if (i >= parts.length) { onEnd && onEnd(); return; }
      const p = parts[i++];
      if (!p.text) return next();
      const u = new SpeechSynthesisUtterance(p.text);
      const v = pick(p.who); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = rate;
      u.pitch = p.who === 'W' ? 1.12 : p.who === 'M' ? 0.88 : 1;
      u.onend = () => setTimeout(next, p.pause);
      u.onerror = () => setTimeout(next, 50);
      speechSynthesis.speak(u);
    };
    next();
  }
  function say(text, who) { play([{ text, who: who || 'N' }]); }
  return { play, say, stop, voices: () => voices };
})();

/* ---------- question index ---------- */
/* Each set: {id, group, title, book, tips, items:[item]}
   item kinds:
   - {q, o:[..], a, ex}                    single MC (grammar/vocab/p5) – also p2 (3 options, spoken)
   - {script:[[who,text],...]|passage, qs:[{q,o,a,ex}]}   block with sub-questions (p3/p4/p6/p7)
*/
const QIndex = (() => {
  let map = null;
  function build() {
    map = {};
    SETS.forEach(set => set.items.forEach((it, bi) => {
      const qs = it.qs || [it];
      qs.forEach((q, qi) => { const id = `${set.id}.${bi}` + (it.qs ? `.${qi}` : ''); q._id = id; map[id] = { set, bi, qi }; });
      it._bid = `${set.id}.${bi}`;
    }));
  }
  return {
    get(id) { if (!map) build(); return map[id]; },
    all() { if (!map) build(); return map; },
    build
  };
})();

/* compact question builder for data files: Q(question, 'opt A|opt B|opt C|opt D', 'B', explanation) */
/* Options are permuted deterministically (seeded by question text) so correct letters are spread evenly. */
function Q(q, o, a, ex) {
  let opts = o.split('|').map(s => s.trim()), ans = 'ABCD'.indexOf(a);
  let h = 2166136261; for (const ch of q + o) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const idx = opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { q, o: idx.map(i => opts[i]), a: idx.indexOf(ans), ex };
}
