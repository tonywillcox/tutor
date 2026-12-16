// Grading and mastery rules. Pure functions: no DOM, no storage.

const PUNCT = /^[\s¿¡"'“”]+|[\s.!?,;:"'“”]+$/g;
const MARKS = /[̀-ͯ]/g;

export function normalize(s) {
  return String(s ?? '').normalize('NFC').toLowerCase().replace(PUNCT, '').replace(/\s+/g, ' ');
}

export function stripMarks(s) {
  return normalize(s).normalize('NFD').replace(MARKS, '').normalize('NFC');
}

// '71', '71°', 'x = 71', '12 m', '1,440', '5/3' → a number; anything else → NaN.
// '13²', '3√' and '1 3' are not one number, so they never match.
export function toNumber(s) {
  const raw = String(s ?? '').toLowerCase().replace(/^[^=]*=/, '').replace(/º/g, '°').replace(/^(?:≈|~|about|approx\.?)\s*/, '').trim();
  if (/\d\s+[\d.]/.test(raw)) return NaN;
  const t = raw
    .replace(/\s+/g, '')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/\.+$/, '')
    .replace(/(?:°|%|[a-z]+)\.?$/, '');
  const m = t.match(/^(-?(?:\d+\.?\d*|\.\d+))(?:\/(\d+\.?\d*))?$/);
  if (!m) return NaN;
  return m[2] ? Number(m[1]) / Number(m[2]) : Number(m[1]);
}

// Words an accent turns into another word: tú/tu (you/your), él/el (he/the), años/anos, qué/que…
const ACCENT_MEANS = new Set(['tú', 'él', 'sí', 'mí', 'más', 'qué', 'cómo', 'dónde', 'cuándo', 'quién', 'cuál', 'cuánto', 'cuántos',
  'cuánta', 'cuántas', 'está', 'están', 'papá', 'mamá', 'año', 'años']);
const words = (s) => normalize(s).split(/\s+/).map((w) => w.replace(/[¿¡?!.,]/g, ''));
// True when a word he left unaccented is one an accent changes (not just any such word in the answer).
const changesWord = (answer, given) => {
  const g = words(given);
  return words(answer).some((w, i) => ACCENT_MEANS.has(w) && g[i] !== w);
};

// Returns { result: 'right' | 'accent' | 'accent-wrong' | 'wrong', expected }.
// The letters match but an accent or ñ is off: in practice that's 'accent', counted right with a note.
// It's 'accent-wrong' (a miss) on a final, where the grade should be honest, and wherever the
// accent makes a different word (tu = your, tú = you).
// A 'number' question is right within q.tol of any listed answer (default: exact).
export function grade(question, given, { final = false } = {}) {
  if (question.type === 'number') {
    const v = toNumber(given);
    const ok = question.answer.some((a) => Math.abs(v - toNumber(a)) <= (question.tol ?? 0) + 1e-9);
    return { result: ok ? 'right' : 'wrong', expected: question.answer[0] };
  }
  // A choice is the exact button picked: options may differ only in capitals ("Lunes" vs "lunes").
  if (question.type === 'choice') return { result: question.answer.includes(given) ? 'right' : 'wrong', expected: question.answer[0] };
  const accepted = question.answer.map(normalize);
  const g = normalize(given);
  const expected = question.answer[0];
  if (accepted.includes(g)) return { result: 'right', expected };
  const near = g && question.answer.find((a) => stripMarks(a) === stripMarks(given));
  if (near) return { result: final || changesWord(near, given) ? 'accent-wrong' : 'accent', expected: near };
  return { result: 'wrong', expected };
}

export const isRight = (verdict) => verdict.result === 'right' || verdict.result === 'accent';

// A question is "known" once it has been answered right twice in a row.
export const KNOWN_STREAK = 2;
export const READY = 90;

export function isKnown(state) {
  return (state?.streak ?? 0) >= KNOWN_STREAK;
}

export function record(state = {}, correct, now = Date.now()) {
  return {
    seen: (state.seen ?? 0) + 1,
    right: (state.right ?? 0) + (correct ? 1 : 0),
    streak: correct ? (state.streak ?? 0) + 1 : 0,
    last: now,
  };
}

// pct: share of questions known (right twice in a row), the same measure "test ready" uses.
// oncePct: share right once, one more right answer from known (drawn lighter on the meter).
// level: color. "hi" only when ready; otherwise from accuracy, once there are enough tries to judge.
export function topicScore(questions, progress) {
  const total = questions.length;
  const st = questions.map((q) => progress[q.id]).filter((s) => s?.seen);
  const known = st.filter(isKnown).length;
  const once = st.filter((s) => s.streak === 1).length;
  const missed = st.filter((s) => !s.streak).length;
  const pct = total ? Math.round((100 * known) / total) : 0;
  const oncePct = total ? Math.round((100 * once) / total) : 0;
  const ready = total > 0 && pct >= READY;
  const accuracy = st.length ? (100 * (st.length - missed)) / st.length : 0;
  return { total, known, once, pct, oncePct, ready, seen: st.length > 0, missed, level: level(ready, accuracy, st.length) };
}

export function level(ready, accuracy, tried) {
  if (!tried) return 'new';
  if (ready) return 'hi';
  if (tried < 3) return accuracy ? 'mid' : 'start';
  if (accuracy >= 60) return 'mid';
  return 'lo';
}

// Order: missed last time, then never seen, then right once, then known (oldest first).
export function priority(state) {
  if (!state?.seen) return 1;
  if (!state.streak) return 0;
  if (state.streak < KNOWN_STREAK) return 2;
  return 3;
}

// Practice final: covers every group (a learning target, or a topic) before any repeats,
// then fills to `size` taking turns across groups, so no area is left out or piled on.
// At most one question per figure or set: questions on one figure, or in one set, give each other away.
export function pickFinal(questions, size, rand = Math.random) {
  const shuffle = (list) => list.map((x) => ({ x, k: rand() })).sort((a, b) => a.k - b.k).map((o) => o.x);
  const groups = new Map();
  for (const q of shuffle(questions)) {
    const g = q.target ?? q.topicId;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(q);
  }
  const usedFigures = new Set();
  const take = (list) => {
    while (list.length) {
      const q = list.shift();
      const key = q.figure ?? q.set;
      if (!key || !usedFigures.has(key)) {
        if (key) usedFigures.add(key);
        return q;
      }
    }
    return null;
  };
  let lists = [...groups.values()];
  const picked = [];
  while (picked.length < size && lists.length) {
    for (const list of lists) {
      if (picked.length >= size) break;
      const q = take(list);
      if (q) picked.push(q);
    }
    lists = lists.filter((l) => l.length);
  }
  return shuffle(picked);
}

export const FINAL_READY = 90;

// A finished final: score, percent, and per topic its right/total, missed questions and Help questions,
// weakest first. firstTry: Map of question id → right on the first try. skipped: ids answered after Help.
export function finalReport(topics, firstTry, skipped = new Set()) {
  const total = firstTry.size;
  const right = [...firstTry.values()].filter(Boolean).length;
  const share = (t) => t.right / (t.total + t.helped.length); // Help counts as a miss when ranking
  const byTopic = topics
    .map((t) => {
      const asked = t.questions.filter((q) => firstTry.has(q.id));
      return { id: t.id, title: t.title, total: asked.length, right: asked.filter((q) => firstTry.get(q.id)).length,
        missed: asked.filter((q) => !firstTry.get(q.id)), helped: t.questions.filter((q) => skipped.has(q.id)) };
    })
    .filter((t) => t.total || t.helped.length)
    .sort((a, b) => share(a) - share(b));
  return { right, total, skipped: skipped.size, pct: total ? Math.round((100 * right) / total) : 0, byTopic };
}

// Ready for the final: 90% of every question asked, Help ones counting as not known.
// The letter grade leaves Help questions out; readiness can't.
export const readyPct = ({ right, total, skipped = 0 }) => (total + skipped ? Math.round((100 * right) / (total + skipped)) : 0);
export const finalReady = (r) => r.total > 0 && readyPct(r) >= FINAL_READY;
export function letter(pct) {
  return pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : pct >= 60 ? 'D' : 'F';
}

export function pickQuestions(questions, progress, size, rand = Math.random) {
  const shuffled = questions.map((q) => ({ q, k: rand() })).sort((a, b) => a.k - b.k).map((x) => x.q);
  return shuffled
    .map((q) => ({ q, p: priority(progress[q.id]), t: progress[q.id]?.last ?? 0 }))
    .sort((a, b) => a.p - b.p || (a.p === 3 ? a.t - b.t : 0))
    .slice(0, size)
    .map((x) => x.q);
}
