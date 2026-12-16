// Screens at phone sizes in light and dark; fails on page errors or sideways scroll.
// Usage: npm run serve (in another shell), then node tests/e2e.mjs [outdir] (default: a new temp folder)
import { chromium } from 'playwright';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const out = process.argv[2] ?? mkdtempSync(join(tmpdir(), 'tutor-e2e-'));
const base = process.env.BASE ?? 'http://localhost:5173';
const course = await (await fetch(`${base}/courses/spanish-10.json`)).json();
const flat = (s) => s.replace(/[*_]/g, '').replace(/\s+/g, '').toLowerCase();
const answerFor = new Map(course.topics.flatMap((t) => t.questions).map((q) => [flat(q.prompt), q.answer[0]]));
const geo = await (await fetch(`${base}/courses/geometry-10.json`)).json();
const geoAnswer = new Map(geo.topics.flatMap((t) => t.questions).map((q) => [q.id, q.answer[0]]));
const fin = await (await fetch(`${base}/courses/spanish-10-final.json`)).json();
// Every course, including ones contributors add.
const index = await (await fetch(`${base}/courses/index.json`)).json();
const all = await Promise.all(index.map(async (m) => (await fetch(`${base}/courses/${m.id}.json`)).json()));
const finAnswer = new Map(fin.topics.flatMap((t) => t.questions).map((q) => [q.id, q.answer[0]]));
// Answer the question on screen: right, or wrong on purpose. Then move on.
async function answer(p, right, key = geoAnswer) {
  const a = key.get(await p.getAttribute('#qform', 'data-q'));
  if (await p.$('#answer')) await p.fill('#answer', right ? a : '999');
  else await p.click(right ? `.choice[data-choice="${a.replace(/"/g, '\\"')}"]` : `.choice:not([data-choice="${a.replace(/"/g, '\\"')}"]) >> nth=0`);
  await p.click('#go'); await p.waitForTimeout(30);
}
const b = await chromium.launch();
const problems = [];
for (const width of [314, 390, 1024]) for (const scheme of ['light', 'dark']) {
  const p = await b.newPage({ viewport: { width, height: 844 }, colorScheme: scheme, deviceScaleFactor: 2 });
  p.on('pageerror', (e) => problems.push(`${width} ${scheme}: ${e}`));
  p.on('console', (m) => m.type() === 'error' && problems.push(`${width} ${scheme}: ${m.text()}`));
  const snap = async (name) => {
    await p.waitForTimeout(250);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > width) problems.push(`${name} ${width} ${scheme}: scrollWidth ${sw}`);
    const cut = await p.evaluate(() => [...document.querySelectorAll('.tbl')].filter((t) => t.scrollWidth > t.clientWidth + 1).length);
    if (cut) problems.push(`${name} ${width} ${scheme}: ${cut} table(s) cut off`);
    if (width === 314 || name === 'course') await p.screenshot({ path: `${out}/${name}-${width}-${scheme}.png`, fullPage: true });
  };
  await p.goto(`${base}/#/`); await snap('grades');
  if ((await p.$$('.tile')).length !== 10) problems.push(`${width} ${scheme}: expected 10 grade tiles`);
  await p.click('a[aria-label="10th grade"]'); await snap('grade-10');
  await p.click('text=Spanish'); await snap('subject-spanish');
  await p.goto(`${base}/#/g/3`); await snap('grade-3');
  if (!(await p.$('text=No classes yet.'))) problems.push(`${width} ${scheme}: empty grade has no message`);
  await p.goto(`${base}/#/g/2`); await p.waitForTimeout(200);
  if (!(await p.$('text=Page not found'))) problems.push(`${width} ${scheme}: grade 2 not handled`);
  await p.goto(`${base}/#/c/spanish-10`); await snap('course');
  for (const topic of ['numbers', 'gustar', 'verbs', 'conjugation', 'speaking']) {
    await p.goto(`${base}/#/c/spanish-10/${topic}`); await snap(`topic-${topic}`);
    await p.goto(`${base}/#/c/spanish-10/${topic}/quiz`); await p.waitForTimeout(200);
    if (await p.$('#answer')) await p.fill('#answer', 'xx'); else await p.click('.choice >> nth=0');
    await p.click('#go'); await snap(`wrong-${topic}`);
  }
  // Finish a round to reach results.
  await p.goto(`${base}/#/c/spanish-10/numbers/quiz`); await p.waitForTimeout(200);
  for (let i = 0; i < 30 && !(await p.$('text=Round done')); i++) {
    const right = answerFor.get(flat(await p.textContent('.prompt')));
    const miss = i === 0; // miss the first one so the results show a miss
    if (await p.$('#answer')) await p.fill('#answer', miss ? 'xx' : right);
    else await p.click(miss ? `.choice:not([data-choice="${right}"]) >> nth=0` : `.choice[data-choice="${right}"]`);
    await p.click('#go'); await p.waitForTimeout(30);
    await p.click('#go'); await p.waitForTimeout(30);
  }
  if (!(await p.$('text=Round done'))) problems.push(`${width} ${scheme}: round never finished`);
  await snap('results');
  // The miss must survive its in-round retry: review offers it.
  await p.click('text=/Practice the \\d+ missed/'); await p.waitForTimeout(200);
  if (!(await p.$('.prompt'))) problems.push(`${width} ${scheme}: review after a miss showed no question`);
  // Bad addresses show a message, not a crash.
  await p.goto(`${base}/#/c/%E0%A4%A`); await p.waitForTimeout(200);
  if (!(await p.$('text=That page didn\'t load'))) problems.push(`${width} ${scheme}: malformed URL not handled`);
  await p.goto(`${base}/#/c/spanish-10/numbers/bogus`); await p.waitForTimeout(200);
  if (await p.$('#qform')) problems.push(`${width} ${scheme}: unknown mode started a quiz`);

  // Geometry: subject, course, every topic and a wrong answer with its figure and why.
  await p.goto(`${base}/#/g/10`); await p.click('text=Geometry'); await snap('subject-geometry');
  await p.click('text=Units 3 and 4'); await snap('geo-course');
  if (!(await p.$('text=Practice final'))) problems.push(`${width} ${scheme}: no practice final on the course page`);
  for (const t of geo.topics) {
    await p.goto(`${base}/#/c/geometry-10/${t.id}`); await snap(`geo-topic-${t.id}`);
    await p.goto(`${base}/#/c/geometry-10/${t.id}/quiz`); await p.waitForTimeout(200);
    await answer(p, false); await snap(`geo-wrong-${t.id}`);
    if (!(await p.$('.why'))) problems.push(`${width} ${scheme}: ${t.id} wrong answer shows no why`);
  }
  // Every figure fits the phone.
  for (const q of geo.topics.flatMap((t) => t.questions).filter((x) => x.figure)) {
    const w = await p.evaluate((svg) => { const d = document.createElement('div'); d.className = 'card'; d.innerHTML = `<figure class="fig">${svg}</figure>`; document.getElementById('app').append(d); const r = d.querySelector('svg').getBoundingClientRect().right; d.remove(); return r; }, geo.figures[q.figure]);
    if (w > width) problems.push(`${width} ${scheme}: figure ${q.figure} runs off screen`);
  }
  // Practice final: 30 questions, one try each, then a grade. Miss 4 on purpose: 26/30 = 87%, a B, not ready.
  await p.goto(`${base}/#/c/geometry-10/all/final`); await p.waitForTimeout(200);
  let asked = 0;
  for (; asked < 40 && (await p.$('#qform')); asked++) {
    if (asked === 10) { // a reload mid-final picks up where it stopped
      await p.reload(); await p.waitForTimeout(250);
      if ((await p.textContent('.progress .sub')).trim() !== '20 left') problems.push(`${width} ${scheme}: reload mid-final didn't resume at 20 left`);
    }
    await answer(p, asked >= 4);
    if (asked === 2) { // reload after seeing a wrong answer: the verdict stays, no second try
      await p.reload(); await p.waitForTimeout(250);
      if (!(await p.$('text=Not yet.'))) problems.push(`${width} ${scheme}: reload after a wrong answer allowed a second try`);
    }
    await p.click('#go'); await p.waitForTimeout(30);
  }
  if (asked !== 30) problems.push(`${width} ${scheme}: final asked ${asked} questions, not 30`);
  await snap('geo-final-results');
  if (!(await p.$('text=87%: 26 of 30 right'))) problems.push(`${width} ${scheme}: final score not shown as 87%: 26 of 30 right`);
  if ((await p.textContent('.hero .big')).trim() !== 'B') problems.push(`${width} ${scheme}: final grade is not B`);
  if (!(await p.$('text=Ready at 90%.'))) problems.push(`${width} ${scheme}: final readiness not shown`);
  if (!(await p.$('.miss .you'))) problems.push(`${width} ${scheme}: missed list doesn't show what was answered`);
  await p.goto(`${base}/#/c/geometry-10`); await p.waitForTimeout(200);
  if (!(await p.$('text=Practice final: 87%. Ready at 90%.'))) problems.push(`${width} ${scheme}: course page doesn't show the last final`);
  // A number answer that isn't a number asks again instead of costing a point.
  await p.goto(`${base}/#/c/geometry-10/polygon-angles/quiz`); await p.waitForTimeout(200);
  for (let i = 0; i < 12 && !(await p.$('input[inputmode="decimal"]')); i++) { await answer(p, true); await p.click('#go'); await p.waitForTimeout(30); }
  await p.fill('#answer', 'abc'); await p.click('#go'); await p.waitForTimeout(50);
  if (!(await p.$('text=Type just the number.')) || (await p.$('.verdict'))) problems.push(`${width} ${scheme}: unreadable number was graded`);
  await p.goto(`${base}/#/c/geometry-10/triangle-angles/final`); await p.waitForTimeout(200);
  if (await p.$('#qform')) problems.push(`${width} ${scheme}: a one-topic final started`);

  // Spanish fall final: every topic, a wrong answer, then a final with Help used twice.
  await p.goto(`${base}/#/g/10/spanish`); await p.click('text=Fall final'); await snap('fin-course');
  await p.click('text=Grids'); await snap('fin-grids');
  if (await p.locator('.tbl.grid').count() !== fin.grids.filter((b) => b.table).length) throw new Error('Grids page is missing a grid');
  if (!(await p.locator('.tbl.grid', { hasText: 'habláis' }).count())) throw new Error('-ar grid has no -áis');
  const finById = new Map(fin.topics.flatMap((t) => t.questions).map((q) => [q.id, q]));
  for (const t of fin.topics) {
    await p.goto(`${base}/#/c/spanish-10-final/${t.id}`); await snap(`fin-topic-${t.id}`);
    await p.goto(`${base}/#/c/spanish-10-final/${t.id}/quiz`); await p.waitForTimeout(200);
    const q = finById.get(await p.getAttribute('#qform', 'data-q'));
    if (!!q.help !== !!(await p.$('[data-act="help"]'))) problems.push(`${width} ${scheme}: ${q.id} Help button doesn't match its Help text`);
    await answer(p, false, finAnswer); await snap(`fin-wrong-${t.id}`);
  }
  // Help on 2 (not counted), miss 3 of the other 28: 25/28 = 89%, a B. Readiness: 25/30 = 83%, not ready.
  await p.goto(`${base}/#/c/spanish-10-final/all/final`); await p.waitForTimeout(200);
  let n = 0, helps = 0, counted = 0;
  for (; n < 40 && (await p.$('#qform')); n++) {
    const helping = helps < 2 && !!(await p.$('[data-act="help"]'));
    if (helping) {
      helps++;
      await p.click('[data-act="help"]'); await p.waitForTimeout(50);
      if (!(await p.$('.help'))) problems.push(`${width} ${scheme}: Help showed no English`);
      if (helps === 2) { // a reload keeps Help used: no free retry at a counted answer
        await p.reload(); await p.waitForTimeout(250);
        if (!(await p.$('.help')) || (await p.$('[data-act="help"]'))) problems.push(`${width} ${scheme}: Help forgotten after reload`);
      }
      if (helps === 1) await snap('fin-help');
    }
    await answer(p, helping || counted++ >= 3, finAnswer);
    if (helping && !(await p.$('text=Not counted: you used Help.'))) problems.push(`${width} ${scheme}: Help answer not marked as not counted`);
    if (await p.$('[data-act="help"]')) problems.push(`${width} ${scheme}: Help still offered after grading`);
    if (helping && helps === 1) { // a reload after answering a Help question: shown graded, no second try
      await p.reload(); await p.waitForTimeout(250);
      if (!(await p.$('.verdict'))) problems.push(`${width} ${scheme}: reload after a Help answer allowed a second try`);
    }
    await p.click('#go'); await p.waitForTimeout(30);
  }
  if (n !== 30) problems.push(`${width} ${scheme}: Spanish final asked ${n} questions, not 30`);
  await snap('fin-final-results');
  if (!(await p.$('text=Your grade is:'))) problems.push(`${width} ${scheme}: no "Your grade is:"`);
  if ((await p.textContent('.hero .big')).trim() !== 'B') problems.push(`${width} ${scheme}: Spanish final grade is not B`);
  if (!(await p.$('text=Not ready yet: 83% with Help counted as missed. Ready at 90%.'))) problems.push(`${width} ${scheme}: Help readiness line wrong`);
  if (!(await p.$('.hero .big.mid'))) problems.push(`${width} ${scheme}: grade color ignores Help`);
  if (!(await p.$('text=89%: 25 of 28 right. 2 with Help, not counted.'))) problems.push(`${width} ${scheme}: Spanish final score line wrong`);
  if ((await p.$$('text=Used Help')).length < 1) problems.push(`${width} ${scheme}: results don't list Help questions by section`);
  if ((await p.$$('h3:text("Missed")')).length < 1) problems.push(`${width} ${scheme}: results don't list misses by section`);
  await p.close();
}
// A bare visit opens the saved grade; the course backs out to its subject.
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(`${base}/#/g/10`); await p.waitForTimeout(200);
  await p.goto(`${base}/`); await p.waitForTimeout(300);
  if (!p.url().endsWith('#/g/10')) problems.push(`bare visit with saved grade went to ${p.url()}`);
  await p.goto(`${base}/#/g/3`); await p.waitForTimeout(200); // a peek at an empty grade isn't saved
  await p.goto(`${base}/`); await p.waitForTimeout(300);
  if (!p.url().endsWith('#/g/10')) problems.push(`peek at empty grade 3 replaced the saved grade: ${p.url()}`);
  await p.goto(`${base}/#/g/10/Spanish`); await p.waitForTimeout(200);
  if (!(await p.$('text=Spanish 10'))) problems.push('capitalized subject address not found');
  await p.goto(`${base}/#/`); await p.waitForTimeout(200);
  if (!(await p.$('.tile.on[aria-label="10th grade"]'))) problems.push('saved grade not marked on the picker');
  await p.goto(`${base}/#/c/spanish-10`); await p.waitForTimeout(200);
  if ((await p.getAttribute('.back', 'href')) !== '#/g/10/spanish') problems.push('course back link is not its subject');
  await p.close();
}
// Enter checks a multiple-choice answer.
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  // Mark every typed numbers question known, so the round opens on a multiple-choice one.
  const typed = course.topics.find((t) => t.id === 'numbers').questions.filter((q) => q.type === 'type');
  await p.goto(`${base}/#/`);
  await p.evaluate((ids) => localStorage.setItem('tutor:progress:spanish-10',
    JSON.stringify(Object.fromEntries(ids.map((id) => [id, { seen: 2, right: 2, streak: 2, last: Date.now() }])))), typed.map((q) => q.id));
  await p.goto(`${base}/#/c/spanish-10/numbers/quiz`); await p.waitForTimeout(200);
  if (await p.$('.choice')) {
    await p.click('.choice >> nth=0'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    if (await p.$('#feedback[hidden]')) problems.push('Enter did not check a multiple-choice answer');
  } else problems.push('no multiple-choice question reached for the Enter check');
  await p.close();
}
// A miss in a practice round teaches: Not yet, what the pick meant, How it works, then one try right away.
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(`${base}/#/c/spanish-10-final/classroom/quiz`); await p.waitForTimeout(200);
  const id = await p.getAttribute('#qform', 'data-q');
  const right = finAnswer.get(id);
  await p.click(`.choice:not([data-choice="${right.replace(/"/g, '\\"')}"]) >> nth=0`); await p.click('#go'); await p.waitForTimeout(50);
  if (!(await p.$('text=Not yet.')) || !(await p.$('text=How it works'))) problems.push('practice miss shows no teaching');
  if (id.startsWith('e-s-') && !(await p.$('text=You picked:'))) problems.push(`${id}: miss doesn't say what the pick meant`);
  if ((await p.textContent('#go')).trim() !== 'Try it again') problems.push('practice miss offers no retry');
  await p.click('#go'); await p.waitForTimeout(50);
  if ((await p.$$('.choice:disabled')).length !== 1) problems.push('retry should rule out only the first pick');
  await p.click(`.choice[data-choice="${right.replace(/"/g, '\\"')}"]`); await p.click('#go'); await p.waitForTimeout(50);
  if (!(await p.$("text=That's it."))) problems.push('right retry not confirmed');
  const left = (await p.textContent('.progress .sub')).trim();
  if (left !== '10 left') problems.push(`a retry changed progress: ${left}`); // still due again later
  await p.screenshot({ path: `${out}/teach-retry-390.png`, fullPage: true });
  // Typed: a question word without its accent is a different word, so it's a miss that shows the accent.
  await p.goto(`${base}/#/c/spanish-10-final/questions/quiz`); await p.waitForTimeout(200);
  let tested = false;
  for (let i = 0; i < 10 && !tested; i++) {
    const a = finAnswer.get(await p.getAttribute('#qform', 'data-q'));
    if (await p.$('#answer')) {
      await p.fill('#answer', a.normalize('NFD').replace(/[\u0300-\u036f]/g, '')); await p.click('#go'); await p.waitForTimeout(50);
      if (!(await p.$('text=Needs the accent:')) || !(await p.$('text=Not yet.'))) problems.push('a question word without its accent should be a miss that shows the accent');
      await p.click('#go'); await p.waitForTimeout(50); // Try it again: the accent line and the reason hide
      if (await p.isVisible('text=Needs the accent:')) problems.push('retry still shows the answer');
      if (await p.isVisible('#feedback p.shows-answer')) problems.push('retry still shows the reason, which gives the answer');
      tested = true;
    } else { await p.click(`.choice[data-choice="${a}"]`); await p.click('#go'); await p.waitForTimeout(30); await p.click('#go'); await p.waitForTimeout(30); }
  }
  if (!tested) problems.push('no typed question reached for the accent check');
  await p.close();
}
// Every choice button, rendered by the app's own code, sends an option that grades right exactly when it is the answer.
{
  const p = await b.newPage();
  await p.goto(`${base}/#/`);
  const bad = await p.evaluate(async (ids) => {
    const V = await import('/js/views.js');
    const { grade } = await import('/js/grade.js');
    const out = [];
    for (const id of ids) {
      const c = await (await fetch(`/courses/${id}.json`)).json();
      for (const q of c.topics.flatMap((t) => t.questions).filter((x) => x.type === 'choice')) {
        const d = document.createElement('div');
        d.innerHTML = V.question(q, 1, 0, c);
        for (const btn of d.querySelectorAll('.choice')) {
          const sent = btn.dataset.choice;
          if ((grade(q, sent).result === 'right') !== (sent === q.answer[0])) out.push(`${id} ${q.id}: "${sent}"`);
          if (!q.options.includes(sent)) out.push(`${id} ${q.id}: button sends "${sent}", not an option`);
        }
      }
    }
    return out;
  }, index.map((m) => m.id));
  problems.push(...bad);
  await p.close();
}
// Every course on a phone: each topic opens, and a quiz takes a wrong answer and teaches.
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', (e) => problems.push(`course check: ${e}`));
  for (const c of all) for (const t of c.topics) {
    await p.goto(`${base}/#/c/${c.id}/${t.id}/quiz`); await p.waitForTimeout(150);
    if (!(await p.$('.prompt'))) { problems.push(`${c.id}/${t.id}: quiz shows no question`); continue; }
    if (await p.$('#answer')) await p.fill('#answer', (await p.getAttribute('#answer', 'inputmode')) === 'decimal' ? '999' : 'zzz'); else await p.click('.choice >> nth=0');
    await p.click('#go'); await p.waitForTimeout(100);
    if (!(await p.$('#feedback .verdict'))) problems.push(`${c.id}/${t.id}: no feedback after an answer`);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > 390) problems.push(`${c.id}/${t.id} quiz: scrollWidth ${sw}`);
  }
  await p.close();
}
// Largest text: 314 px phone at 200% (CSS viewport 157 px).
{
  const p = await b.newPage({ viewport: { width: 157, height: 422 }, deviceScaleFactor: 4 });
  for (const path of ['#/', '#/g/10', '#/c/spanish-10-final/grids', ...all.flatMap((c) => [`#/c/${c.id}`, ...c.topics.map((t) => `#/c/${c.id}/${t.id}`)])]) {
    await p.goto(`${base}/${path}`); await p.waitForTimeout(250);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > 157) problems.push(`200% ${path}: scrollWidth ${sw}`);
    const cut = await p.evaluate(() => [...document.querySelectorAll('.tbl')].filter((t) => t.scrollWidth > t.clientWidth + 1).length);
    if (cut) problems.push(`200% ${path}: ${cut} table(s) cut off`);
    await p.screenshot({ path: `${out}/zoom-${path.replace(/\W+/g, '_')}.png`, fullPage: true });
  }
  await p.close();
}
await b.close();
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('e2e: no errors, no sideways scroll');
