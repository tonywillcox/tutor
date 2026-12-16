// Router and controller. Routes:
//   #/                         grades (a bare visit opens the saved grade)
//   #/g/<grade>[/<subject>]    subjects, then courses
//   #/c/<course>               topics and readiness
//   #/c/<course>/<topic>       the rule, plus start
//   #/c/<course>/<topic|all>/<quiz|review>
//   #/c/<course>/all/final     practice final: every topic, one try each, then a grade

import * as V from './views.js';
import * as store from './store.js';
import { grade, isRight, topicScore, pickQuestions, pickFinal, finalReport, toNumber } from './grade.js';
import * as S from './session.js';
import { href, gradeHref, parseRoute, subjectsFor, isGrade, ordinal, notFound } from './catalog.js';

const ROUND = 10;
const FINAL = 30;
const app = document.getElementById('app');
const cache = {};
let run = null; // { course, scope, mode, session, progress, given, verdict, choice, phase }
// phase: answer → graded → (practice miss) retry → retried. A retry teaches; it never changes a score.

async function getJSON(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (res.status === 404) throw notFound('Check the address.');
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

async function getCourse(id) {
  if (!cache[id]) {
    const c = await getJSON(`/courses/${encodeURIComponent(id)}.json`);
    c.topics.forEach((t) => t.questions.forEach((q) => { q.topicTitle = t.title; q.topicId = t.id; }));
    c.all = c.topics.flatMap((t) => t.questions);
    c.finalSize = pickFinal(c.all, FINAL).length;
    c.byId = new Map(c.all.map((q) => [q.id, q]));
    cache[id] = c;
  }
  return cache[id];
}

function scores(c, progress) {
  const topics = c.topics.map((t) => ({ ...t, score: topicScore(t.questions, progress) }));
  const overall = topicScore(c.all, progress);
  const ready = topics.every((t) => t.score.ready);
  return { topics, overall, ready };
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(html) {
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

async function route() {
  run = null;
  try {
    const { grade: g, subject, courseId, scope, mode } = parseRoute(location.hash);
    if (g) return await (subject ? showSubject(g, subject) : showGrade(g));
    if (!courseId) return showGrades();
    const c = await getCourse(courseId);
    if (!scope) return showCourse(c);
    if (scope === 'reset') return show(V.confirmReset(c));
    if (scope === 'grids' && c.grids) return showGrids(c);
    if (!mode) return showTopic(c, scope);
    return startQuiz(c, scope, mode);
  } catch (e) {
    console.warn(e); // shown to the student below; not a crash
    const title = e.notFound ? 'Page not found' : "That page didn't load";
    document.title = `${title} · Tutor`;
    show(V.message(title, e.message, '#/', 'Pick a grade'));
  }
}

function showGrades() {
  document.title = 'Tutor';
  show(V.grades(store.getGrade()));
}

const subjectsOf = async (g) => subjectsFor(await getJSON('/courses/index.json'), g);

// Only a grade with classes is saved, so a peek at an empty one doesn't become the start page.
async function showGrade(g) {
  const subjects = await subjectsOf(g);
  if (subjects.length) store.setGrade(g);
  document.title = `${ordinal(g)} grade · Tutor`;
  show(V.grade(g, subjects));
}

async function showSubject(g, subjectId) {
  const s = (await subjectsOf(g)).find((x) => x.id === subjectId);
  if (!s) {
    document.title = 'Page not found · Tutor';
    return show(V.message('Page not found', `${ordinal(g)} grade has no ${subjectId}.`, gradeHref(g), 'All subjects'));
  }
  store.setGrade(g);
  const courses = await Promise.all(
    s.courses.map(async (meta) => {
      const c = await getCourse(meta.id);
      return { ...meta, score: topicScore(c.all, store.load(c.id)) };
    }),
  );
  document.title = `${s.title} · Tutor`;
  show(V.subject(g, { ...s, courses }));
}

function showCourse(c) {
  document.title = `${c.title} · Tutor`;
  const { topics, overall, ready } = scores(c, store.load(c.id));
  const saved = store.getRun(c.id);
  const left = saved && S.fromSaved(saved, c.byId) ? new Set(saved.queue).size : 0;
  show(V.course(c, overall, topics, ready, store.canSave(), store.getFinal(c.id), left));
}

function showTopic(c, topicId) {
  const t = c.topics.find((x) => x.id === topicId);
  if (!t) return show(V.message('Topic not found', topicId, href(c.id), 'All topics'));
  document.title = `${t.title} · Tutor`;
  show(V.topic(c, t, topicScore(t.questions, store.load(c.id))));
}

function showGrids(c) {
  document.title = 'Grids · Tutor';
  show(V.grids(c));
}

function startQuiz(c, scope, mode) {
  const progress = store.load(c.id);
  if (mode === 'final') {
    if (scope !== 'all') {
      document.title = 'Page not found · Tutor';
      return show(V.message('Page not found', 'The practice final covers every topic.', href(c.id, 'all', 'final'), 'Start the practice final'));
    }
    const saved = store.getRun(c.id);
    const resumed = S.fromSaved(saved, c.byId); // pick up a final left mid-way
    run = resumed
      ? { course: c, scope, mode, progress, ...resumed, runId: saved.id }
      : { course: c, scope, mode, progress, session: S.createSession(pickFinal(c.all, FINAL), { retry: false }), given: new Map(), runId: `${Date.now()}-${Math.random()}` };
    if (!resumed) store.setRun(c.id, { ...S.toSaved(run.session, run.given), id: run.runId });
    return showQuestion();
  }
  const pool = scope === 'all' ? c.all : c.topics.find((t) => t.id === scope)?.questions;
  if (!pool) return show(V.message('Topic not found', scope, href(c.id), 'All topics'));
  const missed = pool.filter((q) => progress[q.id]?.seen && !progress[q.id].streak);
  const picked = mode === 'review' ? missed : pickQuestions(pool, progress, ROUND);
  if (!picked.length) return show(V.message('Nothing missed', 'Every question here was right last time.', href(c.id, scope, 'quiz'), 'Practice anyway'));
  run = { course: c, scope, mode, progress, session: S.createSession(picked), given: new Map() };
  showQuestion();
}

function showQuestion() {
  const { session, course, scope } = run;
  if (S.isDone(session)) return showResults();
  const q = S.current(session);
  run.verdict = null;
  run.choice = null;
  run.phase = 'answer';
  const options = q.options && !q.fixedOrder ? shuffle(q.options) : q.options;
  const final = run.mode === 'final';
  const label = final ? `Practice final, one try each · ${q.topicTitle}` : scope === 'all' ? q.topicTitle : '';
  show(V.question({ ...q, options, topicTitle: label }, session.total, S.finished(session), course, S.isSkipped(session, q)));
  document.title = `${final ? 'Practice final' : 'Quiz'} · ${course.title}`;
  if (final && run.given.has(q.id)) return showGraded(q); // answered before a reload (Help or not): no second try
  focusAnswer();
}

const focusAnswer = () => (app.querySelector('#answer') ?? app.querySelector('.choice:not(:disabled)'))?.focus();

// Show the answer already given to the current question, with its verdict and Next.
function showGraded(q) {
  const given = run.given.get(q.id) ?? '';
  const input = app.querySelector('#answer');
  if (input) input.value = given;
  run.verdict = grade(q, given, { final: run.mode === 'final' });
  renderVerdict(q, given, run.verdict, S.queueAfter(run.session, isRight(run.verdict)));
}

// Keep the final in progress. Another tab may have finished or restarted it: then this one stops saving.
function saveRun(graded) {
  const { course, session, given, runId } = run;
  if (store.getRun(course.id)?.id !== runId) return;
  store.setRun(course.id, S.isDone(session) ? null : { ...S.toSaved(session, given, graded), id: runId });
}

// The answer to grade, or null: nothing given, or a number question with a typo (not graded:
// a typo shouldn't cost a point). The typo line goes above any explanation already showing.
function readGiven(q) {
  const given = q.type === 'choice' ? run.choice : app.querySelector('#answer').value;
  if (!given || !String(given).trim()) return null;
  if (q.type === 'number' && Number.isNaN(toNumber(given))) {
    const fb = app.querySelector('#feedback');
    fb.querySelector('.typo')?.remove();
    fb.insertAdjacentHTML('afterbegin', '<p class="sub lo typo">Type just the number.</p>');
    fb.hidden = false;
    app.querySelector('#answer').focus();
    return null;
  }
  return given;
}

// Lock the answer in and mark the choices: the right one, and his pick if it was wrong.
function lockAnswer(q, given) {
  const input = app.querySelector('#answer');
  if (input) input.readOnly = true;
  app.querySelector('.keys')?.remove();
  app.querySelectorAll('.choice').forEach((b) => {
    b.disabled = true;
    if (b.dataset.choice === q.answer[0]) b.classList.add('right');
    else if (b.dataset.choice === given) b.classList.add('wrong');
  });
}

function check() {
  const q = S.current(run.session);
  const given = readGiven(q);
  if (given === null) return;
  const verdict = grade(q, given, { final: run.mode === 'final' });
  const skipped = S.isSkipped(run.session, q);
  if (!run.session.firstTry.has(q.id)) run.given.set(q.id, given);
  const { progress, more } = S.submit(run.session, run.progress, q, isRight(verdict));
  run.verdict = verdict;
  run.progress = progress;
  store.save(run.course.id, progress);
  if (run.mode === 'final') saveRun(skipped ? undefined : { id: q.id, correct: isRight(verdict) }); // saved as soon as it's graded, so a reload can't undo it
  renderVerdict(q, given, verdict, more);
}

function renderVerdict(q, given, verdict, more) {
  run.phase = 'graded';
  lockAnswer(q, given);
  app.querySelector('[data-act="help"]')?.remove(); // Help is for before answering
  const fb = app.querySelector('#feedback');
  fb.innerHTML = V.feedback(q, verdict, run.course, S.isSkipped(run.session, q), given);
  fb.hidden = false;
  const go = app.querySelector('#go');
  go.textContent = canRetry() ? 'Try it again' : more ? 'Next question' : 'See results';
  go.disabled = false;
  go.focus();
  if (isRight(verdict)) app.querySelector('#qform').classList.add('pulse');
}

// A miss in a practice round gets one try right away, with the method ("How it works") still on screen.
// Not on a final; not without a method to work from; not a two-option choice, where with his pick
// ruled out only the answer would be left.
const canRetry = () => {
  const q = S.current(run.session);
  const method = q.fix ?? run.course.topics.find((t) => t.id === q.topicId)?.fix;
  return run.session.retry && !isRight(run.verdict) && Boolean(method) && !(q.type === 'choice' && q.options.length <= 2);
};

function startRetry() {
  run.phase = 'retry';
  run.choice = null;
  const input = app.querySelector('#answer');
  if (input) {
    input.readOnly = false;
    input.value = '';
    input.insertAdjacentHTML('afterend', V.keys(run.course));
  }
  app.querySelectorAll('.choice').forEach((b) => {
    const wasWrong = b.classList.contains('wrong');
    b.classList.remove('right', 'wrong');
    b.setAttribute('aria-pressed', 'false');
    b.disabled = wasWrong; // his first pick is out
    b.classList.toggle('dim', wasWrong);
  });
  app.querySelector('#qform').classList.remove('pulse');
  // From memory this time: the answer and anything that gives it away hide; the method stays.
  app.querySelectorAll('#feedback > .verdict, #feedback .you, #feedback .shows-answer').forEach((el) => { el.hidden = true; });
  const go = app.querySelector('#go');
  go.textContent = 'Check again';
  go.disabled = true;
  focusAnswer();
}

// The retry's verdict, above the explanation. The score already has his first try.
function checkRetry() {
  const q = S.current(run.session);
  const given = readGiven(q);
  if (given === null) return;
  const ok = isRight(grade(q, given));
  run.phase = 'retried';
  app.querySelector('#feedback .typo')?.remove();
  lockAnswer(q, given);
  app.querySelectorAll('#feedback .shows-answer:not(.you)').forEach((el) => { el.hidden = false; }); // the verdict below gives the answer
  app.querySelector('#feedback').insertAdjacentHTML('afterbegin', V.retryResult(ok, q, run.course, S.isSkipped(run.session, q)));
  const go = app.querySelector('#go');
  go.textContent = S.queueAfter(run.session, false) ? 'Next question' : 'See results';
  go.disabled = false;
  go.focus();
}

function next() {
  S.answer(run.session, isRight(run.verdict));
  if (run.mode === 'final') saveRun();
  showQuestion();
}

function showResults() {
  const { course, scope, session } = run;
  if (run.mode === 'final') return showFinalResults();
  const { topics } = scores(course, run.progress);
  const touched = new Set([...session.firstTry.keys()].map((id) => course.all.find((q) => q.id === id).topicId));
  const again = href(course.id, scope, 'review');
  show(V.results(course, scope, S.firstTryScore(session), session.missed, topics.filter((t) => touched.has(t.id)), again, run.given));
  document.title = `Round done · ${course.title}`;
  run = null;
}

function showFinalResults() {
  const { course, session } = run;
  const report = finalReport(course.topics, session.firstTry, session.skipped);
  if (report.total) store.setFinal(course.id, { pct: report.pct, right: report.right, total: report.total, skipped: report.skipped, at: Date.now() });
  show(V.finalResults(course, report, run.given));
  document.title = `Practice final results · ${course.title}`;
  run = null;
}

app.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!run) return;
  if (run.phase === 'answer') check();
  else if (run.phase === 'retry') checkRetry();
  else if (run.phase === 'graded' && canRetry()) startRetry();
  else next();
});

app.addEventListener('input', (e) => {
  if (e.target.id !== 'answer') return;
  app.querySelector('#go').disabled = !e.target.value.trim();
  if (run?.phase === 'answer') app.querySelector('#feedback').hidden = true; // clear "Type just the number."
});

app.addEventListener('click', (e) => {
  const el = e.target.closest('button, a');
  if (!el) return;
  if (el.tagName === 'A' && el.getAttribute('href') === location.hash) {
    e.preventDefault();
    route(); // same address (another round, or review again): hashchange won't fire
  } else if (el.dataset.key) {
    const input = app.querySelector('#answer');
    const [a, b] = [input.selectionStart ?? input.value.length, input.selectionEnd ?? input.value.length];
    input.setRangeText(el.dataset.key, a, b, 'end');
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
  } else if (el.dataset.choice && (run?.phase === 'answer' || run?.phase === 'retry')) {
    run.choice = el.dataset.choice;
    app.querySelectorAll('.choice').forEach((b) => b.setAttribute('aria-pressed', b === el));
    const go = app.querySelector('#go');
    go.disabled = false;
    go.focus(); // so Enter checks, the same as a typed answer
  } else if (el.dataset.act === 'help' && run?.phase === 'answer') {
    // The English meaning, in exchange for this question not counting.
    S.skip(run.session);
    if (run.mode === 'final') saveRun();
    const q = S.current(run.session);
    el.replaceWith(document.createRange().createContextualFragment(V.help(q)));
    focusAnswer();
  } else if (el.dataset.act === 'quit') {
    e.preventDefault();
    const { course, scope } = run ?? {};
    location.hash = !course ? '#/' : scope === 'all' ? href(course.id) : href(course.id, scope);
  } else if (el.dataset.act === 'reset-yes') {
    const { courseId } = parseRoute(location.hash);
    store.reset(courseId);
    location.replace(href(courseId)); // back shouldn't return to the confirm page
  }
});

window.addEventListener('hashchange', route);
const saved = store.getGrade();
if (!location.hash && isGrade(saved)) location.replace(gradeHref(saved)); // fires hashchange
else route();
