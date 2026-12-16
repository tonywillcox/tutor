// Checks every course, then writes site/courses/<id>.json and the course index.
// Run with `npm run build:content` (also part of `npm test` and the Vercel build). The output isn't committed.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isGrade } from '../site/js/catalog.js';
import { grade } from '../site/js/grade.js';

// One course per file in content/courses/; the file name is its id. Shared helpers live in content/lib/.
const DIR = new URL('./courses/', import.meta.url);
const files = readdirSync(DIR).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4)).sort();
// A clear message, no stack trace: most readers are adding their first course.
const die = (e) => { console.error(`\n✗ ${e.message}\n`); process.exit(1); };
// The example to copy: checked like a course, and its sample text may not appear in a real one.
const TEMPLATE = await import('./template.mjs').then((m) => m.default, (e) => die(new Error(`content/template.mjs (the example to copy) doesn't load: ${e.message}`)));
const TEMPLATE_TEXT = new Set([...TEMPLATE.topics.flatMap((t) => [...(t.lesson ?? []), ...(t.fix ?? []), ...t.questions.flatMap((q) => [q.prompt, q.why])])]);
// Where a syntax error is: dynamic import doesn't say, `node --check` does ("…/x.mjs:12").
const atLine = (f) => {
  try { execFileSync(process.execPath, ['--check', fileURLToPath(new URL(`${f}.mjs`, DIR))], { stdio: 'pipe' }); return ''; } catch (e) {
    const m = String(e.stderr).match(/\.mjs:(\d+)/); return m ? ` (line ${m[1]})` : '';
  }
};
const COURSES = await Promise.all(files.map(async (f) => {
  const c = (await import(new URL(`${f}.mjs`, DIR)).catch((e) => die(new Error(`content/courses/${f}.mjs doesn't load${atLine(f)}: ${e.message}`)))).default;
  if (c?.id !== f) die(new Error(`content/courses/${f}.mjs: needs \`export default\` a course whose id is "${f}", the file name (got ${JSON.stringify(c?.id)})`));
  return c;
}));
const TYPES = ['type', 'choice', 'number'];
// Figures are inserted into the page as-is: only these SVG tags, no scripts, links, handlers or entities.
const SVG_TAGS = new Set(['svg', 'g', 'polygon', 'path', 'text', 'line', 'polyline', 'circle', 'tspan', 'title']);
const isText = (s) => typeof s === 'string' && s.trim() !== '';
const isList = (a) => Array.isArray(a) && a.length > 0 && a.every(isText);

function check(c) {
  const fail = (msg) => { throw new Error(`content/courses/${c.id}.mjs: ${msg}`); };
  if (!isGrade(c.grade)) fail(`grade must be a number from 3 to 12 (got ${JSON.stringify(c.grade)})`);
  for (const k of ['subject', 'title']) if (!isText(c[k]) || c[k] !== c[k].trim()) fail(`needs a ${k}, with no spaces at either end`);
  if (TEMPLATE && c !== TEMPLATE) {
    const left = [...TEMPLATE_TEXT].filter((x) => JSON.stringify(c).includes(JSON.stringify(x)));
    if (left.length) fail(`still has the template's sample text: replace "${left[0]}"`);
  }
  if (!Array.isArray(c.topics) || !c.topics.length) fail('needs topics: a list with at least one topic');
  const tables = c.tables ?? {};
  const figures = c.figures ?? {};
  // Figures are inserted into the page as-is, so only our own SVG gets through.
  for (const [k, svg] of Object.entries(figures)) {
    const tags = [...String(svg).matchAll(/<\/?([\w:-]+)/g)].map((m) => m[1].toLowerCase());
    if (!String(svg).startsWith('<svg class="geo"') || tags.some((x) => !SVG_TAGS.has(x)) || /\son\w+\s*=|href|&(?!amp;|lt;|gt;|quot;|#39;)|NaN|undefined/i.test(svg)) fail(`figure ${k} is not plain SVG from content/lib/figures.mjs`);
  }
  for (const b of c.grids ?? []) if (b.table && !tables[b.table]) fail(`grids: missing table ${b.table}`);
  // Must match the scopes route() in site/js/main.js handles before topics.
  for (const id of ['grids', 'reset', 'all']) if (c.topics.some((t) => t.id === id)) fail(`topic id ${id} is a reserved address`);
  const ids = new Set();
  for (const t of c.topics) {
    if (!isText(t.id) || !isText(t.title)) fail(`every topic needs an id and a title (${JSON.stringify(t.id ?? t.title)})`);
    if (!Array.isArray(t.questions) || !t.questions.length) fail(`topic ${t.id}: needs questions, a list`);
    t.lesson ??= [];
    for (const b of t.lesson) {
      if (typeof b === 'string') continue;
      if (b.table && !tables[b.table]) fail(`${t.id}: missing table ${b.table}`);
      if (b.figure && !figures[b.figure]) fail(`${t.id}: missing figure ${b.figure}`);
    }
    for (const q of t.questions) {
      if (!isText(q.id)) fail(`topic ${t.id}: a question has no id`);
      if (ids.has(q.id)) fail(`duplicate id ${q.id}`);
      if (!isText(q.prompt)) fail(`${q.id}: no prompt`);
      if (!isList(q.answer)) fail(`${q.id}: answer must be a list of text, like ['photosynthesis'] (got ${JSON.stringify(q.answer)})`);
      if (q.type === 'choice' && !isList(q.options)) fail(`${q.id}: a choice needs options, a list of text`);
      ids.add(q.id);
      if (!TYPES.includes(q.type)) fail(`${q.id}: unknown type ${q.type}`);
      if (!q.why) fail(`${q.id}: no why`);
      if (c.help && !q.help && !q.noHelp) fail(`${q.id}: no help (English of the Spanish on screen)`);
      if (c.help && q.noHelp && /[áéíóúñ¿¡]/.test(q.prompt + (q.starter ? '' : q.hint ?? '') + (q.options ?? []).join(''))) fail(`${q.id}: Spanish on screen but no help`);
      if (q.type === 'choice' && !q.options.includes(q.answer[0])) fail(`${q.id}: answer not in options`);
      if (q.type === 'choice' && new Set(q.options).size !== q.options.length) fail(`${q.id}: repeated option`);
      for (const a of q.answer) if (grade(q, a).result !== 'right') fail(`${q.id}: answer "${a}" doesn't grade right${q.type === 'number' ? ' (a number answer is digits, like 12 or 3.5)' : ''}`);
      if (q.type === 'number' && /\//.test(q.answer[0])) fail(`${q.id}: the number keypad has no "/"`);
      for (const tb of q.tables ?? []) if (!tables[tb]) fail(`${q.id}: missing table ${tb}`);
      if (q.figure && !figures[q.figure]) fail(`${q.id}: missing figure ${q.figure}`);
    }
  }
  return ids.size;
}

const counts = COURSES.map((c) => { try { return check(c); } catch (e) { return die(e); } });
try { check(TEMPLATE); } catch (e) { die(new Error(`content/template.mjs (the example to copy) is broken: ${e.message}`)); }

// One spelling per subject in a grade (the subject tile shows it). The odd one out is named.
const bySubject = Object.groupBy(COURSES, (c) => `${c.grade}/${c.subject.toLowerCase()}`);
for (const group of Object.values(bySubject)) {
  const tally = Object.groupBy(group, (c) => c.subject);
  if (Object.keys(tally).length < 2) continue;
  const [usual, ...odd] = Object.entries(tally).sort((a, b) => b[1].length - a[1].length);
  die(new Error(`subject spelled two ways in grade ${group[0].grade}: "${usual[0]}" (${usual[1].map((c) => c.id)}) and ${odd.map(([k, cs]) => `"${k}" (${cs.map((c) => c.id)})`)}. Use "${usual[0]}" in your course.`));
}

// Every course passed. Start clean, so only courses with a source file are published.
const OUT = new URL('../site/courses/', import.meta.url);
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
COURSES.forEach((c, i) => {
  writeFileSync(new URL(`${c.id}.json`, OUT), JSON.stringify(c, null, 1));
  console.log(`${c.title}: ${c.topics.map((t) => `${t.title} ${t.questions.length}`).join(', ')}. Total ${counts[i]}`);
});
writeFileSync(
  new URL('index.json', OUT),
  JSON.stringify(COURSES.map(({ id, grade: g, subject, title, subtitle }) => ({ id, grade: g, subject, title, subtitle })), null, 1),
);
