// Grades, subjects and addresses. Pure: no DOM, so tests can import it.

export const BANDS = [
  { title: 'Elementary', grades: [3, 4, 5] },
  { title: 'Middle school', grades: [6, 7, 8] },
  { title: 'High school', grades: [9, 10, 11, 12] },
];
const GRADES = BANDS.flatMap((b) => b.grades);
const MODES = ['quiz', 'review', 'final'];

export const isGrade = (n) => GRADES.includes(n);
export const ordinal = (n) => `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n] ?? 'th'}`; // grades 3–12
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const path = (parts) => parts.map(encodeURIComponent).join('/');
// href('spanish-10', 'numbers', 'quiz') → '#/c/spanish-10/numbers/quiz'
export const href = (...parts) => (parts.length ? `#/c/${path(parts)}` : '#/');
// gradeHref(10, 'spanish') → '#/g/10/spanish'
export const gradeHref = (...parts) => `#/g/${path(parts)}`;
// A course's subject page.
export const subjectHref = (c) => gradeHref(c.grade, slug(c.subject));

// A grade's courses grouped by subject, A–Z: [{ id, title, courses }].
export function subjectsFor(courses, grade) {
  const by = new Map();
  for (const c of courses.filter((x) => x.grade === grade)) {
    const id = slug(c.subject);
    if (!by.has(id)) by.set(id, { id, title: c.subject, courses: [] });
    by.get(id).courses.push(c);
  }
  return [...by.values()].sort((a, b) => a.title.localeCompare(b.title));
}

// A wrong address, as opposed to a page that failed to load.
export const notFound = (msg) => Object.assign(new Error(msg), { notFound: true });

// '#/g/10/spanish' → { grade: 10, subject: 'spanish' }
// '#/c/spanish-10/numbers/quiz' → { courseId, scope, mode }. Throws on a bad address.
export function parseRoute(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'g' && parts[1]) {
    const grade = Number(parts[1]);
    if (!isGrade(grade)) throw notFound(`There's no grade ${parts[1]}.`);
    return { grade, subject: parts[2]?.toLowerCase() };
  }
  if (parts[0] !== 'c' || !parts[1]) return {};
  const [, courseId, scope, mode] = parts;
  if (mode && !MODES.includes(mode)) throw notFound("Check the address.");
  return { courseId, scope, mode };
}
