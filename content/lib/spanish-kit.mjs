// Pieces both Spanish final content files share.

// Numbers 0–100 in words (also used for the time and the date).
export const UNITS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce',
  'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós',
  'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
export const TENS = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
export const num = (n) => (n < 30 ? UNITS[n] : n === 100 ? 'cien' : TENS[n - (n % 10)] + (n % 10 ? ` y ${UNITS[n % 10]}` : ''));

// Help from [Spanish, English] pairs: "a = b · c = d".
export const glossPairs = (pairs) => pairs.map(([es, en]) => `${es} = ${en}`).join(' · ');

// Three other entries of a list, for distractors: spread out, never the item itself.
export const others = (list, i, n = 3) => [3, 7, 11, 5, 9].map((k) => list[(i + k) % list.length]).filter((x) => x !== list[i]).slice(0, n);

// A vocabulary word with or without its article both count: "la abuela" or "abuela".
const ARTICLE = /^(el|la|los|las) /;
export const bare = (w) => w.replace(ARTICLE, '');
// "un libro" (a book) counts too: the student may say a/an instead of the.
const A = { el: 'un', la: 'una', los: 'unos', las: 'unas' };
export const withBare = (forms) => [...new Set(forms.flatMap((f) => [f, bare(f), f.replace(ARTICLE, (m, a) => `${A[a]} `)]))];
