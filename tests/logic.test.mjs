import test from 'node:test';
import assert from 'node:assert/strict';
import { isRight, grade, record, topicScore, pickQuestions, isKnown, toNumber, pickFinal, letter, finalReport, finalReady, readyPct } from '../site/js/grade.js';
import * as S from '../site/js/session.js';
import { parseRoute, subjectsFor, ordinal, isGrade } from '../site/js/catalog.js';

const q = { id: 'q1', answer: ['está', 'esta bien'] };

test('grade: exact, case, punctuation, spaces', () => {
  assert.equal(grade(q, 'está').result, 'right');
  assert.equal(grade(q, '  ESTÁ. ').result, 'right');
  assert.equal(grade({ answer: ['¿Cómo estás?'] }, 'cómo estás').result, 'right');
});
test('grade: a missing accent is flagged; it is a miss where it makes another word', () => {
  assert.equal(grade(q, 'esta').result, 'accent-wrong'); // esta = this
  assert.equal(grade({ answer: ['año'] }, 'ano').result, 'accent-wrong');
  assert.equal(grade({ answer: ['el lápiz'] }, 'el lapiz').result, 'accent');
  assert.equal(grade(q, 'es').result, 'wrong');
  assert.equal(grade(q, '').result, 'wrong');
});
test('grade: decomposed unicode input matches', () => {
  assert.equal(grade(q, 'está').result, 'right');
});
test('record and known', () => {
  let s = record(undefined, true);
  assert.equal(isKnown(s), false);
  s = record(s, true);
  assert.equal(isKnown(s), true);
  s = record(s, false);
  assert.deepEqual([s.seen, s.right, s.streak], [3, 2, 0]);
});
test('topicScore levels', () => {
  const qs = [{ id: 'a' }, { id: 'b' }];
  assert.equal(topicScore(qs, {}).level, 'new');
  assert.equal(topicScore(qs, { a: { seen: 1, streak: 0 } }).level, 'start'); // one miss isn't enough to judge
  const qs3 = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  assert.equal(topicScore(qs3, { a: { seen: 1, streak: 0 }, b: { seen: 1, streak: 0 }, c: { seen: 1, streak: 0 } }).level, 'lo');
  const once = topicScore(qs, { a: { seen: 1, streak: 1 }, b: { seen: 1, streak: 1 } });
  assert.deepEqual([once.pct, once.oncePct, once.level, once.ready], [0, 100, 'mid', false]);
  const s = topicScore(qs, { a: { seen: 2, streak: 2 }, b: { seen: 2, streak: 2 } });
  assert.deepEqual([s.pct, s.level, s.missed, s.ready], [100, 'hi', 0, true]);
});
test('pickQuestions: missed first, then unseen, known last', () => {
  const qs = ['known', 'unseen', 'missed', 'once'].map((id) => ({ id }));
  const prog = { known: { seen: 2, streak: 2, last: 1 }, missed: { seen: 1, streak: 0 }, once: { seen: 1, streak: 1 } };
  assert.deepEqual(pickQuestions(qs, prog, 4).map((x) => x.id), ['missed', 'unseen', 'once', 'known']);
  assert.equal(pickQuestions(qs, prog, 2).length, 2);
});
test('session: a miss comes back two later, scored once', () => {
  const s = S.createSession(['a', 'b', 'c', 'd'].map((id) => ({ id })));
  S.answer(s, false); // a missed
  assert.deepEqual(s.queue.map((x) => x.id), ['b', 'c', 'a', 'd']);
  S.answer(s, true); S.answer(s, true);
  S.answer(s, false); // a missed again: not re-scored
  assert.equal(s.missed.length, 1);
  while (!S.isDone(s)) S.answer(s, true);
  assert.deepEqual(S.firstTryScore(s), { right: 3, total: 4, skipped: 0 });
});
test('session: last question missed comes straight back', () => {
  const s = S.createSession([{ id: 'a' }]);
  assert.equal(S.queueAfter(s, false), true);
  S.answer(s, false);
  assert.equal(S.queueAfter(s, true), false);
  S.answer(s, true);
  assert.equal(S.isDone(s), true);
});

import { readFileSync } from 'node:fs';
const course = (id) => JSON.parse(readFileSync(new URL(`../site/courses/${id}.json`, import.meta.url)));
test('courses: every listed answer grades right, choices contain the answer', () => {
  for (const id of ['spanish-10', 'spanish-10-final', 'geometry-10']) for (const t of course(id).topics) for (const q of t.questions) {
    for (const a of q.answer) assert.equal(grade(q, a).result, 'right', `${q.id}: ${a}`);
    if (q.type === 'choice') assert.ok(q.options.includes(q.answer[0]), q.id);
    assert.ok(q.why, `${q.id} has no why`);
  }
});
test('geometry: every learning target 15-31 has questions, every figure exists', () => {
  const c = course('geometry-10');
  const qs = c.topics.flatMap((t) => t.questions);
  for (let t = 15; t <= 31; t++) assert.ok(qs.some((q) => q.target === t), `target ${t}`);
  for (const q of qs) if (q.figure) assert.ok(c.figures[q.figure], q.id);
});

test('numbers: degrees, units, x =, commas and fractions', () => {
  assert.equal(toNumber('71'), 71);
  assert.equal(toNumber(' 71° '), 71);
  assert.equal(toNumber('x = 30'), 30);
  assert.equal(toNumber('12 m'), 12);
  assert.equal(toNumber('1,440'), 1440);
  assert.equal(toNumber('5/3'), 5 / 3);
  assert.equal(toNumber('.5'), 0.5);
  assert.ok(Number.isNaN(toNumber('seventy')));
  assert.ok(Number.isNaN(toNumber('')));
  for (const bad of ['13²', '1 3', '3√', '1 1/2']) assert.ok(Number.isNaN(toNumber(bad)), bad);
  assert.equal(toNumber('71 degrees'), 71);
  for (const ok of ['71º', '71°.', '71 deg.', '≈71', 'about 71']) assert.equal(toNumber(ok), 71, ok);
  const q = { type: 'number', answer: ['71°'] };
  assert.equal(grade(q, '71').result, 'right');
  assert.equal(grade(q, '71.0').result, 'right');
  assert.equal(grade(q, '72').result, 'wrong');
  assert.equal(grade(q, 'abc').result, 'wrong');
  const r = { type: 'number', answer: ['7.2'], tol: 0.05 };
  assert.equal(grade(r, '7.21').result, 'right');
  assert.equal(grade(r, '7.3').result, 'wrong');
});

test('final: covers every target before repeating, never repeats a question', () => {
  const qs = [];
  for (let t = 1; t <= 17; t++) for (let i = 0; i < (t === 1 ? 20 : 2); i++) qs.push({ id: `${t}-${i}`, target: t });
  for (let run = 0; run < 20; run++) {
    const f = pickFinal(qs, 30);
    assert.equal(f.length, 30);
    assert.equal(new Set(f.map((q) => q.id)).size, 30);
    assert.equal(new Set(f.map((q) => q.target)).size, 17);
    assert.ok(f.filter((q) => q.target === 1).length <= 3, 'one big target does not crowd out the rest');
  }
  assert.equal(pickFinal(qs.slice(0, 5), 30).length, 5);
  // Questions sharing a figure give each other away: at most one per figure.
  const figs = [1, 2, 3].flatMap((t) => [0, 1, 2].map((i) => ({ id: `f${t}${i}`, target: t, figure: `fig${t}` })));
  const ff = pickFinal([...figs, { id: 'plain', target: 4 }], 30);
  assert.deepEqual(ff.map((q) => q.target).sort(), [1, 2, 3, 4]);
  const byTopic = pickFinal([{ id: 'a', topicId: 'x' }, { id: 'b', topicId: 'y' }], 1);
  assert.equal(byTopic.length, 1); // groups by topic when there are no targets
  assert.deepEqual([95, 90, 85, 72, 61, 59].map(letter), ['A', 'A', 'B', 'C', 'D', 'F']);
});

test('final report: score, percent, topics weakest first', () => {
  const topics = [{ id: 'x', title: 'X', questions: [{ id: 'a' }, { id: 'b' }] }, { id: 'y', title: 'Y', questions: [{ id: 'c' }, { id: 'd' }] }];
  const r = finalReport(topics, new Map([['a', true], ['b', true], ['c', false]]));
  assert.deepEqual([r.right, r.total, r.pct], [2, 3, 67]);
  assert.deepEqual(r.byTopic.map((t) => [t.id, t.right, t.total]), [['y', 0, 1], ['x', 2, 2]]);
});

test('session: a final in progress saves and restores', () => {
  const qs = ['a', 'b', 'c'].map((id) => ({ id }));
  const byId = new Map(qs.map((q) => [q.id, q]));
  const s = S.createSession(qs, { retry: false });
  S.answer(s, false);
  const back = S.fromSaved(JSON.parse(JSON.stringify(S.toSaved(s, new Map([['a', '12']])))), byId);
  assert.deepEqual(back.session.queue.map((q) => q.id), ['b', 'c']);
  assert.equal(back.session.retry, false);
  assert.equal(back.session.missed[0], qs[0]);
  assert.equal(back.given.get('a'), '12');
  assert.equal(S.fromSaved({ ...S.toSaved(s, new Map()), queue: ['gone'] }, byId), null); // course changed
  assert.equal(S.fromSaved(null, byId), null);
  // Graded but not moved past: restored as answered, and answer() won't count it twice.
  const s2 = S.createSession(qs, { retry: false });
  const r2 = S.fromSaved(S.toSaved(s2, new Map([['a', 'x']]), { id: 'a', correct: false }), byId);
  assert.equal(r2.session.firstTry.get('a'), false);
  S.answer(r2.session, false);
  assert.equal(r2.session.missed.length, 1);
});

test('session: a final asks each question once', () => {
  const s = S.createSession([{ id: 'a' }, { id: 'b' }], { retry: false });
  assert.equal(S.queueAfter(s, false), true); // b is still to come
  S.answer(s, false);
  assert.deepEqual(s.queue.map((x) => x.id), ['b']);
  assert.equal(S.queueAfter(s, false), false); // last one: a miss doesn't come back
  S.answer(s, false);
  assert.ok(S.isDone(s));
  assert.deepEqual(S.firstTryScore(s), { right: 0, total: 2, skipped: 0 });
  assert.equal(s.missed.length, 2);
});

test('submit: a retry after a miss does not count toward mastery', () => {
  const q = { id: 'a' };
  const s = S.createSession([q, { id: 'b' }]);
  let r = S.submit(s, {}, q, false);
  S.answer(s, false);
  assert.equal(r.progress.a.streak, 0);
  S.answer(s, true); // b
  const r2 = S.submit(s, r.progress, q, true); // retry of a
  assert.equal(r2.progress.a.streak, 0);
  assert.equal(r2.progress, r.progress);
});

test('routes: grades, subjects, courses, bad addresses', () => {
  assert.deepEqual(parseRoute('#/'), {});
  assert.deepEqual(parseRoute('#/g/10'), { grade: 10, subject: undefined });
  assert.deepEqual(parseRoute('#/g/10/spanish'), { grade: 10, subject: 'spanish' });
  assert.deepEqual(parseRoute('#/c/spanish-10/numbers/quiz'), { courseId: 'spanish-10', scope: 'numbers', mode: 'quiz' });
  assert.throws(() => parseRoute('#/g/2'));
  assert.equal(isGrade(2), false); // a stale saved grade isn't followed
  assert.equal(isGrade(null), false);
  assert.equal(isGrade(10), true);
  assert.throws(() => parseRoute('#/g/abc'));
  assert.throws(() => parseRoute('#/c/spanish-10/numbers/bogus'));
  assert.deepEqual(parseRoute('#/c/geometry-10/all/final'), { courseId: 'geometry-10', scope: 'all', mode: 'final' });
});
test('subjects: grouped per grade, A to Z', () => {
  const list = [
    { id: 'a', grade: 10, subject: 'Spanish' }, { id: 'b', grade: 10, subject: 'Algebra' },
    { id: 'c', grade: 10, subject: 'Spanish' }, { id: 'd', grade: 9, subject: 'Biology' },
  ];
  const s = subjectsFor(list, 10);
  assert.deepEqual(s.map((x) => x.id), ['algebra', 'spanish']);
  assert.deepEqual(s[1].courses.map((c) => c.id), ['a', 'c']);
  assert.deepEqual(subjectsFor(list, 3), []);
  assert.deepEqual([3, 4, 11, 12].map(ordinal), ['3rd', '4th', '11th', '12th']);
});

test('spanish final: Help on every question with Spanish on screen, most of them', () => {
  const qs = course('spanish-10-final').topics.flatMap((t) => t.questions);
  for (const q of qs) assert.ok(q.help || q.noHelp, q.id);
  for (const q of qs.filter((x) => x.type === 'choice')) assert.ok(q.help, `${q.id}: choices are Spanish or the prompt is`);
  assert.ok(qs.filter((q) => q.help).length > qs.length / 2);
});
test('session: a question answered after Help never counts and never comes back', () => {
  const s = S.createSession([{ id: 'a' }, { id: 'b' }]);
  S.skip(s);
  const { progress } = S.submit(s, {}, { id: 'a' }, false);
  assert.deepEqual(progress, {}); // no mastery recorded
  S.answer(s, false);
  assert.equal(S.current(s).id, 'b'); // not requeued
  S.answer(s, true);
  assert.ok(S.isDone(s));
  assert.deepEqual(S.firstTryScore(s), { right: 1, total: 1, skipped: 1 });
  const back = S.fromSaved({ ...S.toSaved(s, new Map()), queue: ['b'] }, new Map([['a', { id: 'a' }], ['b', { id: 'b' }]]));
  assert.ok(back.session.skipped.has('a')); // survives a reload
});
test('final report: Help questions are left out of the grade and counted per section', () => {
  const topics = [{ id: 't1', title: 'One', questions: [{ id: 'a' }, { id: 'b' }] }, { id: 't2', title: 'Two', questions: [{ id: 'c' }] }];
  const r = finalReport(topics, new Map([['a', true]]), new Set(['b', 'c']));
  assert.equal(r.total, 1); assert.equal(r.pct, 100); assert.equal(r.skipped, 2);
  assert.deepEqual(r.byTopic.map((t) => [t.id, t.right, t.total, t.helped.map((q) => q.id), t.missed.length]), [['t2', 0, 0, ['c'], 0], ['t1', 1, 1, ['b'], 0]]);
});
test('final readiness counts Help questions as not known', () => {
  assert.equal(finalReady({ right: 1, total: 1, skipped: 29 }), false); // 100% grade, but not ready
  assert.equal(finalReady({ right: 27, total: 28, skipped: 2 }), true); // 27/30 = 90%
  assert.equal(finalReady({ right: 27, total: 30 }), true); // older saved finals have no skipped
  assert.equal(finalReady({ right: 0, total: 0, skipped: 30 }), false);
  assert.equal(readyPct({ right: 25, total: 28, skipped: 2 }), 83);
});

test('a choice is graded on the exact option, capitals included', () => {
  const q = { type: 'choice', options: ['Hoy es lunes.', 'Hoy es Lunes.'], answer: ['Hoy es lunes.'] };
  assert.equal(grade(q, 'Hoy es lunes.').result, 'right');
  assert.equal(grade(q, 'Hoy es Lunes.').result, 'wrong');
});

test('an accent slip counts in practice, not on a final or where it changes the word', () => {
  const q = { type: 'type', answer: ['el lápiz'] };
  assert.ok(isRight(grade(q, 'el lapiz')));
  assert.equal(grade(q, 'el lapiz', { final: true }).result, 'accent-wrong');
  assert.ok(!isRight(grade(q, 'el lapiz', { final: true })));
  assert.ok(!isRight(grade({ type: 'type', answer: ['él'] }, 'el')));  // el = the
  assert.ok(!isRight(grade({ type: 'type', answer: ['Tengo quince años'] }, 'tengo quince anos')));
  assert.ok(!isRight(grade(q, 'la silla')));
  assert.ok(isRight(grade({ type: 'type', answer: ['tú enseñas'] }, 'tú ensenas'))); // tú was right; only ñ slipped
});
