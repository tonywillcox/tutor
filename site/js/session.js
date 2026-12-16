// One quiz round. A missed question comes back two questions later, until it's answered right.
// Only the first try counts toward mastery: a retry comes right after seeing the answer.
// A practice final ({ retry: false }) asks each question once, like the real test.
// A question answered after Help (an English meaning) is skipped: it never counts, right or wrong.

import { record } from './grade.js';

const RETRY_GAP = 2;

export function createSession(questions, { retry = true } = {}) {
  return { queue: [...questions], total: questions.length, firstTry: new Map(), missed: [], skipped: new Set(), retry };
}

export function current(session) {
  return session.queue[0];
}

// Help was used on the question on screen: from now on it doesn't count.
export function skip(session) {
  const q = current(session);
  if (!session.firstTry.has(q.id)) session.skipped.add(q.id);
}

export const isSkipped = (session, q) => session.skipped.has(q.id);

export function answer(session, correct) {
  const q = session.queue.shift();
  if (session.skipped.has(q.id)) return; // not counted, not asked again
  if (!session.firstTry.has(q.id)) {
    session.firstTry.set(q.id, correct);
    if (!correct) session.missed.push(q);
  }
  if (!correct && session.retry) session.queue.splice(Math.min(RETRY_GAP, session.queue.length), 0, q);
}

export function isDone(session) {
  return session.queue.length === 0;
}

// Distinct questions finished (answered right at least once this round).
export function finished(session) {
  return session.total - new Set(session.queue.map((q) => q.id)).size;
}

export function firstTryScore(session) {
  const right = [...session.firstTry.values()].filter(Boolean).length;
  return { right, total: session.total - session.skipped.size, skipped: session.skipped.size };
}

// Will a question follow this answer? A wrong answer comes back, except on a final.
export function queueAfter(session, correct) {
  const back = !correct && session.retry && !session.skipped.has(current(session)?.id);
  return back || session.queue.length > 1;
}

// Grade bookkeeping for one answer. Pure: returns new progress; call answer() to advance.
export function submit(session, progress, q, correct, now = Date.now()) {
  const counts = !session.firstTry.has(q.id) && !session.skipped.has(q.id);
  return {
    progress: counts ? { ...progress, [q.id]: record(progress[q.id], correct, now) } : progress,
    more: queueAfter(session, correct),
  };
}

// A round as plain data, so a practice final survives a reload. given: Map id → the first answer typed or picked.
// graded: { id, correct } for the question on screen, graded but not yet moved past (answer() not called).
export function toSaved(session, given, graded) {
  const firstTry = new Map(session.firstTry);
  const missed = session.missed.map((q) => q.id);
  if (graded && !firstTry.has(graded.id)) {
    firstTry.set(graded.id, graded.correct);
    if (!graded.correct) missed.push(graded.id);
  }
  return { queue: session.queue.map((q) => q.id), total: session.total, retry: session.retry, firstTry: [...firstTry], missed, skipped: [...session.skipped], given: [...given] };
}

// Back from plain data. Null if any question no longer exists (the course changed).
export function fromSaved(saved, byId) {
  const ids = [...(saved?.queue ?? []), ...(saved?.missed ?? []), ...(saved?.skipped ?? []), ...(saved?.firstTry ?? []).map(([id]) => id)];
  if (!saved?.queue?.length || !ids.every((id) => byId.has(id))) return null;
  return {
    session: { queue: saved.queue.map((id) => byId.get(id)), total: saved.total, retry: saved.retry,
      firstTry: new Map(saved.firstTry), missed: saved.missed.map((id) => byId.get(id)), skipped: new Set(saved.skipped ?? []) },
    given: new Map(saved.given),
  };
}
