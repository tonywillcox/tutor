// HTML builders. Every string from course data goes through esc() or rich(), except figures (see figure());
// every link through href() or gradeHref().
import { READY, FINAL_READY, letter, finalReady, readyPct } from './grade.js';
import { BANDS, href, gradeHref, subjectHref, ordinal } from './catalog.js';

// An attribute value that must round-trip exactly (a choice's data-choice is graded as-is).
export const attr = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Text to show. A no-break space before " / " keeps "él / ella" from starting a line with a slash.
export const esc = (s) => attr(s).replace(/ \/ /g, '&nbsp;/ ');

// **bold** and *italic* only.
export const rich = (s) =>
  esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');

const promptHtml = (s) => rich(s).replace(/_{3,}/g, '<span class="blank" aria-label="blank"></span>');

const chevron = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';

export const back = (href, label) => `<nav class="bar"><a class="back" href="${href}">${chevron}${esc(label)}</a></nav>`;

const LEVEL_WORD = { new: 'Not started', start: 'Just started', lo: 'Needs work', mid: 'Getting there', hi: 'Ready' };

// Solid = known; lighter = right once.
export const meter = (pct, level, oncePct = 0) =>
  `<div class="meter ${level}"><i style="width:${pct}%"></i>${oncePct ? `<b style="width:${oncePct}%"></b>` : ''}</div>`;
const scoreMeter = (sc) => meter(sc.pct, sc.level, sc.oncePct);
const KNOWN_RULE = 'Known = right twice in a row.';

// Figures are SVG the content script built from coordinates (content/lib/figures.mjs), escaped there.
const figure = (c, id) => (id && c.figures?.[id] ? `<figure class="fig">${c.figures[id]}</figure>` : '');
// The language typed answers are in (Spanish), for spellcheck, voice and the answer shown back.
const answerLang = (q, c) => (q.lang || (q.type === 'type' && c.lang) ? ` lang="${esc(q.lang || c.lang)}"` : '');

// A grid (t.grid): singular and plural columns, bold marks what changes; a blank first heading makes the first column row labels.
// A cell that is a list shows one item per line.
export function table(t) {
  if (!t) return '';
  const key = t.grid ? -1 : t.key ?? t.cols.length - 1;
  const rowLabels = t.grid && !t.cols[0];
  const cell = (c, i) => {
    if (rowLabels && i === 0) return `<th scope="row">${esc(c)}</th>`;
    const h = t.grid && t.cols[i] ? ` data-h="${attr(t.cols[i])}"` : ''; // the column's name, shown when cells stack
    if (Array.isArray(c)) return `<td${h}>${c.map(rich).join('<br>')}</td>`;
    return `<td${h} class="${i === key ? 'key' : ''}${(i > 0 || i === key) && !/\s/.test(c) ? ' nw' : ''}">${rich(c)}</td>`;
  };
  return `<div class="tbl${t.grid ? ' grid' : ''}">${t.title ? `<h3>${esc(t.title)}</h3>` : ''}<table>
    ${t.cols.some(Boolean) ? `<thead><tr>${t.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>` : ''}
    <tbody>${t.rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}

export function grades(saved) {
  return `<header class="stack"><h1>Tutor</h1><p class="sub">Pick your grade.</p></header>
  ${BANDS.map((b) => `<section class="stack" aria-label="${esc(b.title)}"><h2>${esc(b.title)}</h2>
    <div class="tiles">${b.grades.map((g) => `
      <a class="tile${g === saved ? ' on' : ''}" href="${gradeHref(g)}" aria-label="${ordinal(g)} grade"${g === saved ? ' aria-current="true"' : ''}>${g}</a>`).join('')}
    </div></section>`).join('')}`;
}

export function grade(g, subjects) {
  return `${back('#/', 'Grades')}
  <header><h1>${ordinal(g)} grade</h1></header>
  ${subjects.length ? `<div class="tiles wide">${subjects.map((s) => `
    <a class="tile" href="${gradeHref(g, s.id)}">${esc(s.title)}</a>`).join('')}</div>`
    : '<p class="card sub">No classes yet.</p>'}`;
}

export function subject(g, s) {
  return `${back(gradeHref(g), `${ordinal(g)} grade`)}
  <header><h1>${esc(s.title)}</h1></header>
  <section class="stack">${s.courses.map((c) => `
    <a class="card" href="${href(c.id)}">
      <div class="row"><div><div class="topic-title">${esc(c.title)}</div><div class="sub">${esc(c.subtitle)}</div></div>
      <span class="score num ${c.score.level}">${c.score.seen ? c.score.pct + '%' : ''}</span></div>
      ${scoreMeter(c.score)}
    </a>`).join('')}</section>`;
}

// One readiness verdict up top: the last practice final once there is one, practice progress before that.
export function course(c, overall, topics, ready, canSave, last, left) {
  const missed = topics.reduce((n, t) => n + t.score.missed, 0);
  const hero = last
    ? `<div class="big ${finalLevel(readyPct(last))}">${letter(last.pct)}</div>
    <p class="sub num">Practice final: ${last.pct}%${last.skipped ? `, ${last.skipped} with Help` : ''}. ${readyLine(last)}</p>
    <p class="sub num">${overall.pct}% known in practice. ${KNOWN_RULE}</p>`
    : `<div class="big ${ready ? 'hi' : overall.level === 'hi' ? 'mid' : overall.level}">${overall.pct}<small>%</small></div>
    <p class="sub">${ready ? 'Test ready. Take a practice final to check.' : `Known. Test ready at ${READY}% in every topic.`}</p>
    <p class="sub">${KNOWN_RULE}</p>`;
  return `${back(subjectHref(c), c.subject)}
  <header class="hero">
    <h1>${esc(c.title)}</h1>
    ${hero}
  </header>
  ${canSave ? '' : `<p class="card sub">This browser won't save progress (private mode?). Use a normal window to keep it.</p>`}
  <div class="actions">
    <a class="btn" href="${href(c.id, 'all', 'quiz')}">${overall.seen ? 'Practice weakest' : 'Start practicing'}</a>
    ${missed ? `<a class="btn secondary" href="${href(c.id, 'all', 'review')}">Review ${missed} missed</a>` : ''}
  </div>
  <a class="card" href="${href(c.id, 'all', 'final')}">
    <div class="topic-title">${left ? 'Finish the practice final' : last ? 'New practice final' : 'Practice final'}</div>
    <div class="sub num">${left ? `${left} left. Picks up where you stopped.` : `${c.finalSize} questions, every topic, one try each`}</div>
  </a>
  ${c.grids ? `<a class="card" href="${href(c.id, 'grids')}"><div class="topic-title">Grids</div><div class="sub">${esc(c.gridsSub ?? '')}</div></a>` : ''}
  <section class="stack" aria-label="Topics">${topics.map((t, i) => `${t.part && t.part !== topics[i - 1]?.part ? `
    <h2 class="part">${esc(t.part)}</h2>` : ''}
    <a class="card" href="${href(c.id, t.id)}">
      <div class="row"><div><div class="topic-title">${esc(t.title)}</div>
        <div class="sub ${t.score.level}">${LEVEL_WORD[t.score.level]}</div></div>
        <span class="score num ${t.score.level}">${t.score.seen ? t.score.pct + '%' : ''}</span></div>
      ${scoreMeter(t.score)}
    </a>`).join('')}</section>
  ${overall.seen ? `<a class="btn text" href="${href(c.id, 'reset')}">Reset progress</a>` : ''}`;
}

export function confirmReset(c) {
  return `${back(href(c.id), c.title)}
  <section class="card"><h2>Reset all ${esc(c.title)} progress?</h2><p class="sub">Every topic and your last final go back to zero. This can't be undone.</p>
  <div class="actions"><button class="btn danger" data-act="reset-yes">Reset progress</button>
  <a class="btn secondary" href="${href(c.id)}">Keep progress</a></div></section>`;
}

// Lesson blocks: a line of text, a figure or a table.
const blocks = (c, list) => list
  .map((b) => (typeof b === 'string' ? `<p>${rich(b)}</p>` : b.figure ? figure(c, b.figure) : table(c.tables?.[b.table])))
  .join('');

export const grids = (c) => `${back(href(c.id), c.title)}
  <header><h1>Grids</h1></header>
  <section class="card lesson">${blocks(c, c.grids)}</section>`;

export function topic(c, t, score) {
  const lesson = blocks(c, t.lesson ?? []);
  return `${back(href(c.id), c.title)}
  <header class="hero">
    <h1>${esc(t.title)}</h1>
    <div class="big ${score.level}">${score.pct}<small>%</small></div>
    <p class="sub num">${score.known} of ${score.total} known${score.once ? `, ${score.once} right once` : ''}</p>
    <p class="sub">${KNOWN_RULE}</p>
  </header>
  <div class="actions">
    <a class="btn" href="${href(c.id, t.id, 'quiz')}">${score.seen ? 'Keep practicing' : 'Start quiz'}</a>
    ${score.missed ? `<a class="btn secondary" href="${href(c.id, t.id, 'review')}">Review ${score.missed} missed</a>` : ''}
  </div>
  ${lesson ? `<section class="card lesson"><h2>The rule</h2>${lesson}</section>` : ''}`;
}

const field = (attrs) =>
  `<input class="answer" id="answer" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer" ${attrs}>`;

// Help: what the question says, in English. Once open, the question doesn't count.
export const help = (q) =>
  `<div class="why help"><span class="label">In English</span><p>${rich(q.help)}</p></div>`;
const helpButton = (q, skipped) =>
  !q.help ? '' : skipped ? help(q) : '<button type="button" class="btn text help-btn" data-act="help">Help (won\'t count)</button>';

export const keys = (c) => (c.keys ? `<div class="keys" aria-label="Accent keys">${c.keys.map((k) => `<button type="button" data-key="${esc(k)}" tabindex="-1">${esc(k)}</button>`).join('')}</div>` : '');

export function question(q, total, done, c, skipped = false) {
  const pct = Math.round((100 * done) / total);
  const input =
    q.type === 'choice'
      ? `<div class="choices" role="group" aria-label="Choices">${q.options
          .map((o) => `<button type="button" class="choice" data-choice="${attr(o)}" aria-pressed="false">${esc(o)}</button>`)
          .join('')}</div>`
      : q.type === 'number'
        ? field('inputmode="decimal" placeholder="Type a number"')
        : `${field(`${answerLang(q, c)} placeholder="Type your answer"`)}
         ${keys(c)}`;
  return `<nav class="progress"><a class="back" href="#" data-act="quit">${chevron}Quit</a>${meter(pct, 'new')}<span class="sub num">${total - done} left</span></nav>
  <form class="card" id="qform" autocomplete="off" data-q="${esc(q.id)}">
    ${q.topicTitle ? `<div class="sub">${esc(q.topicTitle)}</div>` : ''}
    ${figure(c, q.figure)}
    <p class="prompt"${q.lang ? ` lang="${esc(q.lang)}"` : ''}>${promptHtml(q.prompt)}</p>
    ${q.hint ? `<p class="hint">${rich(q.hint)}</p>` : ''}
    ${helpButton(q, skipped)}
    ${input}
    <div id="feedback" class="stack" hidden></div>
    <button class="btn" id="go" type="submit" disabled>Check answer</button>
  </form>`;
}

// Marked letters (á, ñ …) in bold, so an accent miss shows exactly what was off.
const markLetters = (w) => esc(w).replace(/[áéíóúüñ¿¡]/gi, '<strong>$&</strong>');

// What a Spanish choice means, from its Help gloss ("a = b · c = d"): teaches what his pick said.
const meaning = (q, option) => (q.help ?? '').split(' · ').find((g) => g.startsWith(`${option} = `))?.slice(option.length + 3);

// On a miss, a long list folds behind a tap, so the next button stays in reach on a phone.
const missTable = (t) => (t && t.rows.length > 12
  ? `<details class="fold"><summary>Show ${esc(t.title ?? 'the list')}</summary>${table(t)}</details>` : table(t));

// The method ("How it works": the question's own, else its topic's), then this question's reason
// and the tables. A retry hides .shows-answer, which usually gives the answer away.
const teach = (q, c) => {
  const fix = q.fix ?? c.topics?.find((t) => t.id === q.topicId)?.fix;
  return `<div class="why${fix ? '' : ' shows-answer'}"><span class="label">How it works</span>
    ${fix ? fix.map((line) => `<p>${rich(line)}</p>`).join('') : ''}
    ${q.why ? `<p class="shows-answer">${fix ? '<b>This one:</b> ' : ''}${rich(q.why)}</p>` : ''}</div>
    <div class="shows-answer">${(q.tables ?? []).map((id) => missTable((c.tables ?? {})[id])).join('')}</div>`;
};

export function feedback(q, verdict, c, skipped = false, given = '') {
  const note = skipped ? '<span class="sub">Not counted: you used Help.</span>' : '';
  if (verdict.result === 'right') return `<div class="verdict"><b class="hi">Right.</b>${note}</div>`;
  if (verdict.result === 'accent') {
    return `<div class="verdict"><b class="hi">Right.</b><span>Add the accent:</span><span class="ans"${answerLang(q, c)}>${markLetters(verdict.expected)}</span>${note}</div>`;
  }
  const lang = answerLang(q, c);
  if (verdict.result === 'accent-wrong') {
    return `<div class="verdict"><b class="lo">Not yet.</b>${note}</div>
    <p class="you shows-answer">Needs the accent: <span class="ans"${lang}>${markLetters(verdict.expected)}</span></p>
    ${teach(q, c)}`;
  }
  const picked = q.type === 'choice' && given ? meaning(q, given) : null;
  const right = q.type === 'choice' ? meaning(q, verdict.expected) : null;
  return `<div class="verdict"><b class="lo">Not yet.</b>${note}</div>
    ${picked ? `<p class="you">You picked: <span${lang}>${esc(given)}</span> ("${esc(picked)}")</p>` : ''}
    <p class="you shows-answer">Answer: <span class="ans"${lang}>${esc(verdict.expected)}</span>${right ? ` ("${esc(right)}")` : ''}</p>
    ${teach(q, c)}`;
}

// After Help a question doesn't come back; otherwise a miss is asked again.
export const retryResult = (ok, q, c, skipped) => (ok
  ? `<div class="verdict"><b class="hi">That's it.</b>${skipped ? '' : '<span class="sub">You\'ll see it again.</span>'}</div>`
  : `<div class="verdict"><b class="lo">Still not it.</b><span>Answer:</span><span class="ans"${answerLang(q, c)}>${esc(q.answer[0])}</span></div>`);

// A missed question: figure, prompt, given line, what was answered, the answer, and why.
const missItem = (q, c, given) => `<div class="miss">${figure(c, q.figure)}<span${q.lang ? ` lang="${esc(q.lang)}"` : ''}>${promptHtml(q.prompt)}</span>
    ${q.hint ? `<span class="sub">${rich(q.hint)}</span>` : ''}
    ${given ? `<span class="you">You: <s${answerLang(q, c)}>${esc(given)}</s></span>` : ''}
    <span class="a"${answerLang(q, c)}>${esc(q.answer[0])}</span>
    ${q.why ? `<p class="sub">${rich(q.why)}</p>` : ''}</div>`;

export function results(c, scope, score, missed, topicScores, again, given) {
  return `<header class="hero">
    <h1>Round done</h1>
    <div class="big num">${score.right}<small>/${score.total}</small></div>
    <p class="sub">${score.total ? 'Right on the first try' : 'No score: every question used Help'}${score.skipped && score.total ? `. ${score.skipped} with Help, not counted.` : ''}</p>
  </header>
  <div class="actions">
    ${missed.length ? `<a class="btn" href="${again}">Practice the ${missed.length} missed</a>` : `<a class="btn" href="${href(c.id, scope, 'quiz')}">Next round</a>`}
    <a class="btn secondary" href="${href(c.id)}">All topics</a>
  </div>
  ${missed.length ? `<section class="card"><h2>Missed</h2>${missed.map((q) => missItem(q, c, given.get(q.id))).join('')}</section>` : ''}
  <section class="card"><h2>Topics</h2><p class="sub">${KNOWN_RULE} Light bar = right once.</p>${topicScores.map((t) => `
    <div class="stack tight"><div class="row"><span>${esc(t.title)}</span><span class="sub num">${t.score.known} of ${t.score.total} known</span></div>${scoreMeter(t.score)}</div>`).join('')}</section>`;
}

// Help questions count as misses for readiness, though not for the letter grade.
const readyLine = (r) => (finalReady(r) ? 'Ready for the final.'
  : r.skipped ? `Not ready yet: ${readyPct(r)}% with Help counted as missed. Ready at ${FINAL_READY}%.`
    : `Ready at ${FINAL_READY}%.`);
const finalLevel = (pct) => (pct >= FINAL_READY ? 'hi' : pct >= 70 ? 'mid' : 'lo');

// Practice final results: the grade, the verdict, then each section with its misses, weakest first.
export function finalResults(c, report, given) {
  const { right, total, pct, skipped, byTopic } = report;
  const ready = finalReady(report);
  const weak = byTopic.filter((t) => t.right < t.total || t.helped.length);
  const helpNote = skipped ? ` ${skipped} with Help, not counted.` : '';
  const grade = total
    ? `<p class="sub">Your grade is:</p>
    <div class="big ${finalLevel(readyPct(report))}">${letter(pct)}</div>
    <p class="sub num">${pct}%: ${right} of ${total} right.${helpNote}</p>
    <p class="sub">${readyLine(report)}${!ready && weak.length ? ' Practice the sections below, then try again.' : ''}</p>`
    : `<p class="sub">No grade: every question used Help.</p>`;
  return `<header class="hero">
    <h1>Practice final</h1>
    ${grade}
  </header>
  <div class="actions">
    ${weak.length ? `<a class="btn" href="${href(c.id, weak[0].id)}">Practice ${esc(weak[0].title)}</a>` : ''}
    <a class="btn${weak.length ? ' secondary' : ''}" href="${href(c.id, 'all', 'final')}">New practice final</a>
    <a class="btn text" href="${href(c.id)}">All topics</a>
  </div>
  <h2>By section</h2>
  ${byTopic.map(({ missed: misses, helped: helps, ...t }) => {
    return `<section class="card">
    <a class="stack tight topic-link" href="${href(c.id, t.id)}"><div class="row"><span>${esc(t.title)}</span><span class="sub num">${t.total ? `${t.right} of ${t.total}` : 'Help only'}</span></div>${t.total ? meter(Math.round((100 * t.right) / t.total), finalLevel((100 * t.right) / t.total)) : ''}</a>
    ${misses.length ? `<h3>Missed</h3>${misses.map((q) => missItem(q, c, given.get(q.id))).join('')}` : ''}
    ${helps.length ? `<h3>Used Help</h3>${helps.map((q) => missItem(q, c)).join('')}` : ''}
    ${!misses.length && !helps.length ? '<p class="sub">All right.</p>' : ''}
  </section>`;
  }).join('')}`;
}

export const message = (title, body, href, label) =>
  `<section class="card"><h2>${esc(title)}</h2><p class="sub">${esc(body)}</p><a class="btn" href="${href}">${esc(label)}</a></section>`;
