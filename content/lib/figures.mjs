// Geometry figures as inline SVG, built once by the content script (never in the browser).
// Coordinates are SVG units, y pointing down. Every label goes through esc().
//
// fig({
//   alt: 'what a screen reader hears',
//   pts: { A: [0, 100], B: [80, 0], C: [160, 100] },
//   polys: [['A', 'B', 'C']],            closed shapes
//   segs: [['A', 'X']],                  open lines
//   dashed: [['A', 'X']],
//   hide: ['X'],                         points drawn without a name
//   lab: { C: [0, -14] },                move a name (dx, dy) from its default spot
//   sides: [['A', 'B', '12']],           length text beside a side, outside the shape
//   angles: [['A', 'B', 'C', '27°']],    text inside the angle at A, between rays A→B and A→C
//   arcs: [['A', 'B', 'C', 2]],          n arcs mark congruent angles
//   right: [['A', 'B', 'C']],            right-angle square at A
//   ticks: [['A', 'B', 1]],              n tick marks mark congruent sides
//   par: [['A', 'B']],                   parallel arrow pointing A→B
//   texts: [[x, y, 'text']],             free text (axis numbers)
// })

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const r1 = (n) => Math.round(n * 10) / 10;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]);
const unit = (a) => (len(a) ? mul(a, 1 / len(a)) : [0, -1]);
const mid = (a, b) => mul(add(a, b), 0.5);
const centroid = (ps) => mul(ps.reduce(add, [0, 0]), 1 / ps.length);
const line = (a, b, cls = '') => `<line${cls ? ` class="${cls}"` : ''} x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}"/>`;
const text = (p, s, cls = '') => `<text${cls ? ` class="${cls}"` : ''} x="${r1(p[0])}" y="${r1(p[1])}">${esc(s)}</text>`;

export function fig(f) {
  const P = (n) => {
    if (!f.pts[n]) throw new Error(`figure "${f.alt}": no point ${n}`);
    return f.pts[n];
  };
  const polys = f.polys ?? [];
  const shapeOf = (names) => polys.find((poly) => names.every((n) => poly.includes(n)));
  const out = [];
  const marks = [];
  const words = [];

  for (const poly of polys) out.push(`<polygon points="${poly.map((n) => P(n).map(r1).join(',')).join(' ')}"/>`);
  for (const [a, b] of f.segs ?? []) out.push(line(P(a), P(b)));
  for (const [a, b] of f.dashed ?? []) out.push(line(P(a), P(b), 'dash'));

  // Names sit outside their shape, away from its center.
  for (const n of Object.keys(f.pts)) {
    if (f.hide?.includes(n)) continue;
    const shape = shapeOf([n]);
    const from = shape ? centroid(shape.map(P)) : centroid(Object.values(f.pts));
    const off = f.lab?.[n] ?? mul(unit(sub(P(n), from)), 14);
    words.push(text(add(P(n), off), n, 'name'));
  }

  for (const [a, b, s] of f.sides ?? []) {
    const m = mid(P(a), P(b));
    const shape = shapeOf([a, b]);
    const normal = unit([P(b)[1] - P(a)[1], P(a)[0] - P(b)[0]]);
    const away = shape && len(sub(add(m, normal), centroid(shape.map(P)))) < len(sub(m, centroid(shape.map(P)))) ? mul(normal, -1) : normal;
    words.push(text(add(m, mul(away, 13)), s, 'side'));
  }

  // Rays from vertex v toward a and b: unit vectors, the bisector, and the half-angle.
  const rays = (v, a, b) => {
    const u = unit(sub(P(a), P(v)));
    const w = unit(sub(P(b), P(v)));
    const half = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1]))) / 2;
    return { u, w, bis: unit(add(u, w)), half };
  };
  const arc = (v, u, w, r) => {
    const s = add(P(v), mul(u, r));
    const e = add(P(v), mul(w, r));
    const sweep = u[0] * w[1] - u[1] * w[0] > 0 ? 1 : 0;
    return `<path class="mk" d="M${r1(s[0])},${r1(s[1])} A${r},${r} 0 0 ${sweep} ${r1(e[0])},${r1(e[1])}"/>`;
  };

  for (const [v, a, b, s] of f.angles ?? []) {
    const { u, w, bis, half } = rays(v, a, b);
    const r = Math.min(46, Math.max(24, 13 / Math.sin(half)));
    marks.push(arc(v, u, w, 11));
    words.push(text(add(P(v), mul(bis, r)), s, 'ang'));
  }
  for (const [v, a, b, n] of f.arcs ?? []) {
    const { u, w } = rays(v, a, b);
    for (let i = 0; i < n; i++) marks.push(arc(v, u, w, 14 + 4 * i));
  }
  for (const [v, a, b] of f.right ?? []) {
    const { u, w } = rays(v, a, b);
    const p1 = add(P(v), mul(u, 10));
    const p2 = add(p1, mul(w, 10));
    const p3 = add(P(v), mul(w, 10));
    marks.push(`<polyline class="mk" points="${[p1, p2, p3].map((p) => p.map(r1).join(',')).join(' ')}"/>`);
  }
  for (const [a, b, n] of f.ticks ?? []) {
    const d = unit(sub(P(b), P(a)));
    const nrm = [-d[1], d[0]];
    for (let i = 0; i < n; i++) {
      const c = add(mid(P(a), P(b)), mul(d, (i - (n - 1) / 2) * 5));
      marks.push(line(add(c, mul(nrm, 6)), add(c, mul(nrm, -6)), 'mk'));
    }
  }
  for (const [a, b] of f.par ?? []) {
    const d = unit(sub(P(b), P(a)));
    const nrm = [-d[1], d[0]];
    const tip = add(mid(P(a), P(b)), mul(d, 5));
    const back = add(tip, mul(d, -9));
    marks.push(`<polyline class="mk" points="${[add(back, mul(nrm, 6)), tip, add(back, mul(nrm, -6))].map((p) => p.map(r1).join(',')).join(' ')}"/>`);
  }
  for (const [x, y, s] of f.texts ?? []) words.push(text([x, y], s, 'side'));

  // Fit the view to everything drawn, with room for the words.
  const all = [...Object.values(f.pts), ...(f.texts ?? []).map(([x, y]) => [x, y])];
  const pad = 26;
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const box = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad].map(r1);
  return `<svg class="geo" width="${box[2]}" height="${box[3]}" viewBox="${box.join(' ')}" role="img" aria-label="${esc(f.alt)}"><g class="ln">${out.join('')}</g><g>${marks.join('')}</g><g class="tx">${words.join('')}</g></svg>`;
}
