// Geometry 10: built from the class "Geometry Unit 3 & Unit 4 Final Review" (learning targets 15–31),
// photographed 2026-12-14. Every question carries its learning target, so the practice final covers all 17.
// Answers are worked here, not copied from the student's handwritten work.
import { fig } from '../lib/figures.mjs';

const N = (id, target, prompt, ans, why, more = {}) => ({ id, type: 'number', target, prompt, answer: [String(ans)], why, ...more });
// The first option is the answer; the app shuffles them unless fixedOrder.
const C = (id, target, prompt, options, why, more = {}) => ({ id, type: 'choice', target, prompt, options, answer: [options[0]], why, ...more });

// ---------- Figures ----------
const two = (shift = 190) => ({ A: [0, 110], B: [40, 20], C: [130, 110], D: [shift, 110], E: [shift + 40, 20], F: [shift + 130, 110] });
const pair = { polys: [['A', 'B', 'C'], ['D', 'E', 'F']] };
const bowtie = { A: [0, 0], B: [200, 0], E: [0, 140], D: [200, 140], C: [100, 70] };
const bowPolys = [['A', 'B', 'C'], ['E', 'D', 'C']];
const g = (x, y) => [x * 24, -y * 24]; // graph units → SVG

const figures = {
  amt: fig({ alt: 'Triangle AMT: angle A is 27°, angle M is 82°, angle T is unknown.', pts: { A: [0, 110], M: [150, 20], T: [190, 110] },
    polys: [['A', 'M', 'T']], angles: [['A', 'M', 'T', '27°'], ['M', 'A', 'T', '82°'], ['T', 'A', 'M', '?']] }),
  ext: fig({ alt: 'Triangle UVW with side WU extended past U to N. The exterior angle at U is 131°, angle W is 57°, angle V is unknown.',
    pts: { N: [0, 110], U: [70, 110], W: [230, 110], V: [130, 20] }, polys: [['U', 'V', 'W']], segs: [['N', 'U']],
    angles: [['U', 'N', 'V', '131°'], ['W', 'U', 'V', '57°'], ['V', 'U', 'W', '?']], lab: { U: [0, 16], N: [-12, 0], W: [12, 0] } }),
  iso: fig({ alt: 'Triangle ABC with AB and AC marked equal. Angle B is 65°, angle A is unknown.', pts: { A: [100, 10], B: [30, 140], C: [170, 140] },
    polys: [['A', 'B', 'C']], ticks: [['A', 'B', 1], ['A', 'C', 1]], angles: [['B', 'A', 'C', '65°'], ['A', 'B', 'C', '?']] }),
  quad: fig({ alt: 'Quadrilateral CDAB: angle C is 120°, angle B is 95°, angle A is 85°, angle D is unknown.',
    pts: { C: [10, 40], D: [150, 0], A: [170, 140], B: [20, 140] }, polys: [['C', 'D', 'A', 'B']],
    angles: [['C', 'D', 'B', '120°'], ['B', 'C', 'A', '95°'], ['A', 'B', 'D', '85°'], ['D', 'A', 'C', '?']] }),
  mid: fig({ alt: 'Triangles FGH and JHK meet at H, the midpoint of GK. GH and HK are marked equal.',
    pts: { G: [0, 110], F: [50, 20], H: [110, 110], J: [170, 20], K: [220, 110] }, polys: [['G', 'F', 'H'], ['H', 'J', 'K']],
    ticks: [['G', 'H', 1], ['H', 'K', 1]], lab: { H: [0, 16] } }),
  sss: fig({ alt: 'Triangles ABC and DEF. All three pairs of sides are marked equal.', pts: two(), ...pair,
    ticks: [['A', 'B', 1], ['D', 'E', 1], ['B', 'C', 2], ['E', 'F', 2], ['A', 'C', 3], ['D', 'F', 3]] }),
  sas: fig({ alt: 'Triangles ABC and DEF. AB matches DE, AC matches DF, and angle A matches angle D.', pts: two(), ...pair,
    ticks: [['A', 'B', 1], ['D', 'E', 1], ['A', 'C', 2], ['D', 'F', 2]], arcs: [['A', 'B', 'C', 1], ['D', 'E', 'F', 1]] }),
  asa: fig({ alt: 'Triangles ABC and DEF. Angle A matches angle D, angle C matches angle F, and AC matches DF.', pts: two(), ...pair,
    ticks: [['A', 'C', 1], ['D', 'F', 1]], arcs: [['A', 'B', 'C', 1], ['D', 'E', 'F', 1], ['C', 'A', 'B', 2], ['F', 'D', 'E', 2]] }),
  aas: fig({ alt: 'Triangles ABC and DEF. Angle A matches angle D, angle C matches angle F, and BC matches EF.', pts: two(), ...pair,
    ticks: [['B', 'C', 1], ['E', 'F', 1]], arcs: [['A', 'B', 'C', 1], ['D', 'E', 'F', 1], ['C', 'A', 'B', 2], ['F', 'D', 'E', 2]] }),
  ssa: fig({ alt: 'Triangles ABC and DEF. AB matches DE, BC matches EF, and angle A matches angle D.', pts: two(), ...pair,
    ticks: [['A', 'B', 1], ['D', 'E', 1], ['B', 'C', 2], ['E', 'F', 2]], arcs: [['A', 'B', 'C', 1], ['D', 'E', 'F', 1]] }),
  kite: fig({ alt: 'Triangles ABC and DBC share side BC. AB matches DB and AC matches DC.',
    pts: { A: [100, 0], B: [20, 90], C: [180, 90], D: [100, 180] }, polys: [['A', 'B', 'C'], ['D', 'B', 'C']],
    ticks: [['A', 'B', 1], ['D', 'B', 1], ['A', 'C', 2], ['D', 'C', 2]] }),
  vert: fig({ alt: 'Segments AD and BE cross at C, making triangles ABC and EDC. AC matches DC and BC matches EC.',
    pts: bowtie, polys: bowPolys, ticks: [['A', 'C', 1], ['D', 'C', 1], ['B', 'C', 2], ['E', 'C', 2]], lab: { C: [0, -16] } }),
  par: fig({ alt: 'Segments AD and BE cross at C. Angle A matches angle D, and AC matches DC.',
    pts: bowtie, polys: bowPolys, ticks: [['A', 'C', 1], ['D', 'C', 1]],
    arcs: [['A', 'B', 'C', 1], ['D', 'E', 'C', 1]], lab: { C: [0, -16] } }),
  perp: fig({ alt: 'Triangles ABD and CBD share side BD. BD is perpendicular to AC at D, and AD matches DC.',
    pts: { B: [100, 0], A: [0, 140], D: [100, 140], C: [200, 140] }, polys: [['A', 'B', 'D'], ['C', 'B', 'D']],
    right: [['D', 'B', 'A']], ticks: [['A', 'D', 1], ['D', 'C', 1]], lab: { D: [0, 16] } }),
  proof22: fig({ alt: 'Segments AD and BE cross at C. AB is parallel to ED, and C is the midpoint of EB.',
    pts: bowtie, polys: bowPolys, par: [['A', 'B'], ['E', 'D']], ticks: [['B', 'C', 1], ['E', 'C', 1]], lab: { C: [0, -16] } }),
  bis: fig({ alt: 'Triangles ABD and CBD share side BD. AB matches CB, and BD splits angle B into two equal angles.',
    pts: { B: [100, 0], A: [10, 110], C: [190, 110], D: [100, 170] }, polys: [['A', 'B', 'D'], ['C', 'B', 'D']],
    ticks: [['A', 'B', 1], ['C', 'B', 1]], arcs: [['B', 'A', 'D', 1], ['B', 'D', 'C', 1]] }),
  lmo: fig({ alt: 'Triangles LMN and LON share side LN. LN is perpendicular to MO at N, and MN matches NO.',
    pts: { L: [100, 0], M: [0, 150], N: [100, 150], O: [200, 150] }, polys: [['L', 'M', 'N'], ['L', 'O', 'N']],
    right: [['N', 'L', 'M']], ticks: [['M', 'N', 1], ['N', 'O', 1]], lab: { N: [0, 16] } }),
  grid: fig({ alt: 'Graph: rectangle ABCD with D at (1, 2), A at (1, 4), B at (4, 4), C at (4, 2). Its image has A′ at (1, 6), B′ at (7, 6), C′ at (7, 2), and D did not move. A dashed line runs from D through B to B′.',
    pts: { O: g(0, 0), X: g(8.5, 0), Y: g(0, 7.5), D: g(1, 2), A: g(1, 4), B: g(4, 4), C: g(4, 2), "A′": g(1, 6), "B′": g(7, 6), "C′": g(7, 2) },
    hide: ['O', 'X', 'Y'], segs: [['O', 'X'], ['O', 'Y']], polys: [['D', 'A', 'B', 'C'], ['D', "A′", "B′", "C′"]], dashed: [['D', "B′"]],
    lab: { D: [-12, 12], B: [10, 12], C: [10, 12] },
    texts: [[48, 14, '2'], [96, 14, '4'], [144, 14, '6'], [192, 14, '8'], [-12, -48, '2'], [-12, -96, '4'], [-12, -144, '6']] }),
  sf: fig({ alt: 'Triangle ABC with AB 12, BC 6, AC 9, and a larger triangle DEF with DE 20, EF 10, DF 15.',
    pts: { A: [0, 90], B: [84, 43.5], C: [72, 90], D: [130, 90], E: [270, 12.5], F: [250, 90] }, polys: [['A', 'B', 'C'], ['D', 'E', 'F']],
    sides: [['A', 'B', '12'], ['B', 'C', '6'], ['A', 'C', '9'], ['D', 'E', '20'], ['E', 'F', '10'], ['D', 'F', '15']] }),
  nml: fig({ alt: 'Triangle NML with angle N 79°, NL 30, and NM unknown. Triangle CDE with angle C 79°, CE 12, CD 16.',
    pts: { N: [0, 0], M: [150, 0], L: [20, 100], C: [215, 0], D: [275, 0], E: [223, 40] }, polys: [['N', 'M', 'L'], ['C', 'D', 'E']],
    angles: [['N', 'M', 'L', '79°'], ['C', 'D', 'E', '79°']], sides: [['N', 'L', '30'], ['N', 'M', '?'], ['C', 'E', '12'], ['C', 'D', '16']] }),
  split: fig({ alt: 'Triangle ABC with DE parallel to BC. AD is 24, DB is 20, AE is x, EC is 25.',
    pts: { A: [100, 0], B: [0, 180], C: [200, 180], D: [45.5, 98.2], E: [154.5, 98.2] },
    polys: [['A', 'B', 'C'], ['A', 'D', 'E'], ['D', 'B', 'C', 'E']], par: [['D', 'E'], ['B', 'C']],
    sides: [['A', 'D', '24'], ['D', 'B', '20'], ['A', 'E', 'x'], ['E', 'C', '25']] }),
  tri3: fig({ alt: 'Three triangles. CBA: angle B 81°, angle A 49°. QRP: angle Q 50°, angle P 49°. UVW: angle U 30°, angle V 81°.',
    pts: { B: [0, 90], A: [90, 90], C: [10, 10], Q: [150, 90], P: [250, 90], R: [190, 10], U: [70, 130], W: [180, 130], V: [125, 210] },
    polys: [['C', 'B', 'A'], ['R', 'Q', 'P'], ['U', 'W', 'V']],
    angles: [['B', 'A', 'C', '81°'], ['A', 'B', 'C', '49°'], ['Q', 'P', 'R', '50°'], ['P', 'Q', 'R', '49°'], ['U', 'W', 'V', '30°'], ['V', 'U', 'W', '81°']] }),
  pya: fig({ alt: 'Right triangle with legs 6 and 4 and hypotenuse x.', pts: { P: [0, 100], R: [150, 100], Q: [150, 0] },
    polys: [['P', 'R', 'Q']], hide: ['P', 'R', 'Q'], right: [['R', 'P', 'Q']], sides: [['P', 'R', '6'], ['R', 'Q', '4'], ['P', 'Q', 'x']] }),
  pyb: fig({ alt: 'Right triangle with one leg 13, the other leg x, and hypotenuse 15.', pts: { S: [0, 0], T: [0, 130], U: [70, 130] },
    polys: [['S', 'T', 'U']], hide: ['S', 'T', 'U'], right: [['T', 'S', 'U']], sides: [['S', 'T', '13'], ['T', 'U', 'x'], ['S', 'U', '15']] }),
};

// ---------- Tables ----------
const tables = {
  triangle: {
    title: 'Triangle angle rules', cols: ['Rule', 'Says'], key: 0,
    rows: [
      ['Triangle sum', 'The 3 inside angles add to **180°**.'],
      ['Exterior angle', 'An outside angle = the 2 far inside angles added.'],
      ['Linear pair', 'Angles on a straight line add to **180°**.'],
      ['Isosceles', 'Angles across from the equal sides are equal.'],
      ['Equilateral', 'All sides equal, every angle **60°**.'],
      ['Exterior sum', 'One outside angle per corner: they add to **360°**.'],
    ],
  },
  polygons: {
    title: 'Inside angles add to (n − 2) · 180°', cols: ['Shape', 'Sides', 'Sum'],
    rows: [['Triangle', '3', '180°'], ['Quadrilateral', '4', '360°'], ['Pentagon', '5', '540°'], ['Hexagon', '6', '720°'], ['Octagon', '8', '1080°'], ['Decagon', '10', '1440°']],
  },
  regular: {
    title: 'Regular polygon (all angles equal)', cols: ['Find', 'Do'], key: 0,
    rows: [['Each inside angle', '(n − 2) · 180 ÷ n'], ['Each outside angle', '360 ÷ n'], ['Number of sides', 'n = 360 ÷ outside angle'], ['Inside + outside', '180°']],
  },
  marks: {
    title: 'What the diagram tells you', cols: ['You see', 'It means'], key: 0,
    rows: [
      ['Same tick marks', 'Equal sides'], ['Same arcs', 'Equal angles'], ['Small square', 'Right angle, 90°'],
      ['Midpoint', 'Two equal halves'], ['X of two lines', 'Vertical angles are equal'], ['Shared side', 'Equal to itself (reflexive)'],
      ['Parallel lines + a Z', 'Alternate interior angles are equal'], ['Bisector', 'Cuts an angle or side in two equal parts'],
    ],
  },
  shortcuts: {
    title: 'The four shortcuts', cols: ['Name', 'You need'], key: 0,
    rows: [
      ['SSS', '3 pairs of sides'], ['SAS', '2 sides and the angle **between** them'],
      ['ASA', '2 angles and the side **between** them'], ['AAS', '2 angles and a side **not** between them'],
    ],
  },
  reasons: {
    title: 'Reasons you\'ll use', cols: ['Reason', 'Use it when'], key: 0,
    rows: [
      ['Given', 'The problem told you.'], ['Definition of midpoint', 'A midpoint makes two equal halves.'],
      ['Vertical angles', 'Two lines cross: opposite angles are equal.'], ['Reflexive property', 'A side both triangles share.'],
      ['Alternate interior angles', 'Parallel lines make a Z: the angles in it are equal.'],
      ['Definition of bisector', 'It cuts an angle into two equal angles.'],
      ['Definition of perpendicular', '⊥ makes right angles, and right angles are equal.'],
      ['SSS, SAS, ASA, AAS', 'Proves the triangles congruent.'], ['CPCTC', 'After that: any matching parts are equal.'],
    ],
  },
  proof22: {
    title: 'Prove ΔABC ≅ ΔDEC', cols: ['Statement', 'Reason'],
    rows: [
      ['AB ∥ ED', 'Given'], ['∠ABC ≅ ∠DEC', 'Alternate interior angles'], ['C is the midpoint of EB', 'Given'],
      ['BC ≅ EC', 'Definition of midpoint'], ['∠ACB ≅ ∠DCE', 'Vertical angles'], ['ΔABC ≅ ΔDEC', 'ASA'],
    ],
  },
  dilation: {
    title: 'Scale factor = new ÷ original', cols: ['Scale factor', 'Does'], key: 0,
    rows: [['More than 1', 'Enlarges'], ['Between 0 and 1', 'Shrinks'], ['Exactly 1', 'Same size']],
  },
  similar: {
    title: 'Similar triangles', cols: ['Rule', 'Says'], key: 0,
    rows: [
      ['~ (similar)', 'Same shape: equal angles, sides in proportion.'], ['≅ (congruent)', 'Same shape and same size.'],
      ['AA', '2 pairs of equal angles proves similar.'], ['SSS similarity', 'All 3 side ratios are equal.'],
      ['Order', 'Letters in the same order match: ΔABC ~ ΔDEF means A↔D.'],
      ['Parallel line', 'A line parallel to one side splits the other two in the same ratio.'],
    ],
  },
  classify: {
    title: 'With c the longest side', cols: ['If', 'The triangle is'],
    rows: [['a² + b² = c²', 'Right'], ['a² + b² > c²', 'Acute'], ['a² + b² < c²', 'Obtuse']],
  },
};

// ---------- Topic 1: Triangle angles (targets 15, 17) ----------
const triangleAngles = [
  N('ta-amt', 15, 'Find ∠**T**.', '71°', 'The three angles of a triangle add to **180°**. 180 − 27 − 82 = **71°**.', { figure: 'amt' }),
  ...[[50, 65], [90, 34], [38, 38], [112, 29], [45, 45]].map(([a, b]) =>
    N(`ta-two-${a}-${b}`, 15, `A triangle has angles of ${a}° and ${b}°. Find the third angle.`, `${180 - a - b}°`,
      `The angles add to **180°**: 180 − ${a} − ${b} = **${180 - a - b}°**.${a === 90 ? ' In a right triangle the two small angles always add to 90°.' : ''}`)),
  N('ta-ext-v', 15, 'The exterior angle at **U** is 131° and ∠W is 57°. Find ∠V.', '74°',
    'An exterior angle equals the two far inside angles added: 131 = ∠V + 57, so ∠V = **74°**. Or: ∠U inside = 180 − 131 = 49 (a straight line is 180°), then 180 − 49 − 57 = 74.', { figure: 'ext' }),
  N('ta-ext-2', 15, 'An exterior angle of a triangle is 120°. One far inside angle is 70°. Find the other one.', '50°',
    'Exterior angle = the two far inside angles added: 120 = 70 + x, so x = **50°**.'),
  N('ta-ext-3', 15, 'The two far inside angles are 40° and 75°. Find the exterior angle.', '115°',
    'Add the two far inside angles: 40 + 75 = **115°**.'),
  N('ta-ext-4', 15, 'An exterior angle is (2x + 10)°. Its far inside angles are (x + 20)° and 50°. Find **x**.', '60',
    'Exterior = far insides added: 2x + 10 = x + 20 + 50. So 2x + 10 = x + 70, and **x = 60**.'),
  N('ta-iso-1', 15, 'An isosceles triangle has a vertex angle of 40°. Find each base angle.', '70°',
    'The two base angles are equal and share what\'s left of 180: (180 − 40) ÷ 2 = **70°**.'),
  N('ta-iso-2', 15, 'An isosceles triangle has base angles of 52°. Find the vertex angle.', '76°',
    'Both base angles are 52°: 180 − 52 − 52 = **76°**.'),
  N('ta-iso-3', 15, 'Find ∠A.', '50°',
    'The tick marks say AB = AC, so the angles across from them match: ∠C = ∠B = 65°. Then 180 − 65 − 65 = **50°**.', { figure: 'iso' }),
  C('ta-iso-4', 15, 'In an isosceles triangle, which angles are equal?',
    ['The two across from the equal sides', 'The vertex angle and one base angle', 'All three', 'None'],
    'The equal sides "look at" the equal angles: the angles across from them, called the base angles.'),
  N('ta-eq-1', 15, 'Each angle of an equilateral triangle measures how many degrees?', '60°',
    'All three angles are equal and add to 180: 180 ÷ 3 = **60°**.'),
  C('ta-eq-2', 15, 'A triangle is equilateral. What is true about its 3 sides?', ['All three are equal', 'Only two are equal', 'None are equal'],
    '*Equi-lateral* means equal sides: all three.'),
  N('ta-eq-3', 15, 'An equilateral triangle has one side (3x + 2) and another side 14. Find **x**.', '4',
    'Every side is equal: 3x + 2 = 14, so 3x = 12 and **x = 4**.'),
  N('ta-360', 17, 'Take one exterior angle at each corner of a triangle. What do the three add to?', '360°',
    'Always **360°**, whatever the triangle. The proof: three straight lines (3 × 180 = 540) minus the inside angles (180) leaves 360.', { set: 'exterior-sum' }),
  N('ta-ext-5', 17, 'Two exterior angles of a triangle (one per corner) are 110° and 130°. Find the third.', '120°',
    'The three exterior angles add to 360: 360 − 110 − 130 = **120°**.', { set: 'exterior-sum' }),
  C('ta-pf-1', 17, 'Proving the exterior angles add to 360°: why does each exterior angle + its inside angle = 180°?',
    ['They form a linear pair: a straight line is 180°', 'They are vertical angles', 'The triangle sum theorem', 'They are alternate interior angles'],
    'The exterior angle and its inside angle sit side by side on one straight line. A straight line is 180°: a **linear pair**.'),
  N('ta-pf-2', 17, 'Three linear pairs add to 3 × 180 = 540°. The three inside angles add to 180°. What is left for the three exterior angles?', '360°',
    '540 − 180 = **360°**. That is the whole proof.', { set: 'exterior-sum' }),
  C('ta-pf-3', 17, 'Which line finishes the proof that the exterior angles add to 360°?',
    ['540° − 180° = 360°', '180° + 180° = 360°', '3 × 120° = 360°', '360° ÷ 3 = 120°'],
    'The linear pairs give 540°, the triangle sum takes away 180°, and **360°** is left. 3 × 120 works only for an equilateral triangle, so it proves nothing in general.', { set: 'exterior-sum' }),
];

// ---------- Topic 2: Polygon angles (target 16) ----------
const SUMS = [[4, 'a quadrilateral'], [5, 'a pentagon'], [6, 'a hexagon'], [8, 'an octagon'], [10, 'a decagon'], [12, 'a dodecagon']];
const polygonAngles = [
  C('pa-formula', 16, 'What is the formula for the sum of the inside angles of a polygon with n sides?',
    ['(n − 2) · 180°', 'n · 180°', '(n − 2) · 360°', '360° ÷ n'],
    'From one corner you can cut any polygon into **n − 2** triangles, and each triangle holds 180°.'),
  ...SUMS.map(([n, name]) => N(`pa-sum-${n}`, 16, `What is the sum of the inside angles of ${name} (${n} sides)?`, `${(n - 2) * 180}°`,
    `(n − 2) · 180 = ${n - 2} · 180 = **${(n - 2) * 180}°**.`, { tables: ['polygons'] })),
  N('pa-quad', 16, 'Find ∠D.', '60°',
    'A quadrilateral\'s angles add to (4 − 2) · 180 = 360°. 360 − 120 − 95 − 85 = **60°**.', { figure: 'quad' }),
  N('pa-pent', 16, 'A pentagon has angles of 100°, 110°, 120°, 95° and x. Find x.', '115°',
    'A pentagon holds (5 − 2) · 180 = 540°. 540 − 100 − 110 − 120 − 95 = **115°**.'),
  ...[[6, 'hexagon'], [8, 'octagon'], [5, 'pentagon']].map(([n, name]) => N(`pa-reg-${n}`, 16, `Each inside angle of a regular ${name} measures how many degrees?`,
    `${((n - 2) * 180) / n}°`, `Sum ÷ number of angles: ${(n - 2) * 180} ÷ ${n} = **${((n - 2) * 180) / n}°**.`, { tables: ['regular'] })),
  C('pa-ext', 16, 'The exterior angles of any polygon (one per corner) add to…', ['360°', '180°', '(n − 2) · 180°', 'It depends on the number of sides'],
    'Walk around any polygon and you turn one full circle: **360°**, for every polygon.'),
  N('pa-ext-72', 16, 'Each exterior angle of a regular polygon is 72°. How many sides does it have?', '5',
    'The exterior angles share 360° equally: n = 360 ÷ 72 = **5**.', { tables: ['regular'] }),
  N('pa-ext-40', 16, 'Each exterior angle of a regular polygon is 40°. How many sides?', '9', 'n = 360 ÷ 40 = **9**.', { tables: ['regular'] }),
  N('pa-ext-dec', 16, 'Each exterior angle of a regular decagon (10 sides) measures how many degrees?', '36°', '360 ÷ 10 = **36°**.'),
  N('pa-ext-hex', 16, 'Each exterior angle of a regular hexagon measures how many degrees?', '60°', '360 ÷ 6 = **60°**.'),
  N('pa-int-150', 16, 'Each inside angle of a regular polygon is 150°. How many sides?', '12',
    'Inside + outside = 180, so each exterior angle is 30°. n = 360 ÷ 30 = **12**.', { tables: ['regular'] }),
  N('pa-int-108', 16, 'An inside angle of a regular polygon is 108°. What is its exterior angle?', '72°',
    'They sit on a straight line: 180 − 108 = **72°**.'),
];

// ---------- Topic 3: Congruent parts (targets 18, 19) ----------
const congruentParts = [
  ...[['W', '∠A'], ['G', '∠F'], ['T', '∠L']].map(([v, ans], i) =>
    C(`cp-w-${v}`, 18, `ΔWGT ≅ ΔAFL. ∠${v} ≅ ?`, [ans, ...['∠A', '∠F', '∠L'].filter((x) => x !== ans)],
      `Match letters by position: W↔A, G↔F, T↔L. ${v} is letter ${i + 1}, so it matches letter ${i + 1}: **${ans}**.`)),
  ...[['WG', 'AF'], ['GT', 'FL'], ['WT', 'AL']].map(([s, ans]) =>
    C(`cp-s-${s}`, 18, `ΔWGT ≅ ΔAFL. ${s} ≅ ?`, [ans, ...['AF', 'FL', 'AL'].filter((x) => x !== ans)],
      `Each letter keeps its position: W↔A, G↔F, T↔L. So ${s} matches **${ans}**.`)),
  C('cp-60', 18, 'ΔWGT ≅ ΔAFL. What does that say about the angles?',
    ['Each angle matches its partner: ∠W ≅ ∠A, ∠G ≅ ∠F, ∠T ≅ ∠L', 'Every angle is 60°', 'All six angles are equal', 'Nothing: it\'s only about sides'],
    'Congruent means matching parts are equal. It doesn\'t give sizes; only an equilateral triangle has 60° angles.'),
  C('cp-pqr-1', 18, 'ΔPQR ≅ ΔXYZ. QR ≅ ?', ['YZ', 'XY', 'XZ'], 'Q↔Y and R↔Z, so QR ↔ **YZ**.'),
  C('cp-pqr-2', 18, 'ΔPQR ≅ ΔXYZ. ∠R ≅ ?', ['∠Z', '∠X', '∠Y'], 'R is third, Z is third: **∠Z**.'),
  C('cp-dog-1', 18, 'ΔDOG ≅ ΔCAT. ∠O ≅ ?', ['∠A', '∠C', '∠T'], 'D↔C, O↔A, G↔T. ∠O ↔ **∠A**.'),
  C('cp-dog-2', 18, 'ΔDOG ≅ ΔCAT. DG ≅ ?', ['CT', 'CA', 'AT'], 'D↔C and G↔T, so DG ↔ **CT**.'),
  C('cp-order-1', 18, '∠A ≅ ∠J, ∠B ≅ ∠K and ∠C ≅ ∠L. Which statement is written correctly?',
    ['ΔABC ≅ ΔJKL', 'ΔABC ≅ ΔKJL', 'ΔABC ≅ ΔLKJ', 'ΔABC ≅ ΔJLK'],
    'Matching angles must sit in the same position: A with J, B with K, C with L. **ΔABC ≅ ΔJKL**.'),
  C('cp-order-2', 18, '∠R ≅ ∠Y, ∠S ≅ ∠X and ∠T ≅ ∠Z. Which statement is correct?', ['ΔRST ≅ ΔYXZ', 'ΔRST ≅ ΔXYZ', 'ΔRST ≅ ΔZYX'],
    'Line partners up: R with Y, S with X, T with Z. **ΔRST ≅ ΔYXZ**.'),
  C('cp-mid', 19, 'H is the midpoint of GK. What can you mark congruent?', ['GH ≅ HK', 'FH ≅ HJ', 'FG ≅ JK', '∠F ≅ ∠J'],
    'A midpoint cuts a segment into two equal halves. It\'s the midpoint of **GK**, so **GH ≅ HK**. Nothing is said about the other sides.', { figure: 'mid' }),
  C('cp-seg-mid', 19, 'M is the midpoint of AB. Which is true?', ['AM ≅ MB', 'AM ≅ AB', 'MB ≅ AB'], 'A midpoint makes two equal halves: **AM ≅ MB**.'),
  C('cp-tick', 19, 'Two sides have the same number of tick marks. They are…', ['Congruent', 'Parallel', 'Perpendicular'],
    'Tick marks mean equal length. Parallel is shown with arrows; perpendicular with a small square.', { tables: ['marks'] }),
  C('cp-arc', 19, 'Two angles have the same number of arcs. They are…', ['Congruent', 'Supplementary', 'Right angles'],
    'Matching arcs mean equal angles.', { tables: ['marks'] }),
  C('cp-vert', 19, 'Two lines cross in an X. The angles across from each other are…', ['Congruent (vertical angles)', 'Supplementary', 'Complementary'],
    'Opposite angles in an X are **vertical angles**, and they\'re always equal. This is an "invisible" part: nobody marks it.'),
  C('cp-refl', 19, 'Two triangles share side BD. Why is BD ≅ BD?', ['Reflexive property', 'Vertical angles', 'Definition of midpoint', 'Given'],
    'A shared side is equal to itself: the **reflexive property**. Another "invisible" part.'),
  C('cp-par', 19, 'AB ∥ CD. A line crosses both, making a Z. The angles inside the Z are…', ['Congruent (alternate interior angles)', 'Supplementary', 'Vertical angles'],
    'Parallel lines make the angles in the corners of a Z equal: **alternate interior angles**.'),
  C('cp-bis', 19, 'BD bisects ∠ABC. What is congruent?', ['∠ABD ≅ ∠DBC', 'AD ≅ DC', 'AB ≅ BC'],
    'To bisect an angle is to cut it into two equal angles: **∠ABD ≅ ∠DBC**. It says nothing about sides.'),
  C('cp-square', 19, 'A small square drawn in a corner means…', ['A right angle, 90°', 'The sides are equal', 'The angle is 45°'], 'The square marks a **right angle**.'),
  C('cp-perp', 19, 'BD ⊥ AC at D. What does that give you?', ['∠BDA and ∠BDC are both right angles, so they\'re congruent', 'BD ≅ AC', 'AD ≅ DC'],
    'Perpendicular (⊥) lines meet at right angles. All right angles are 90°, so they\'re congruent. Lengths aren\'t given.'),
];

// ---------- Topic 4: Congruence shortcuts (targets 20, 21) ----------
const SHORT = ['SSS', 'SAS', 'ASA', 'AAS', 'Not enough to tell'];
const diagram = (id, figure, ans, why) => ({ id, type: 'choice', target: 21, prompt: 'Which shortcut proves these triangles congruent?', options: SHORT, fixedOrder: true, answer: [ans], why, figure, tables: ['shortcuts'] });
const shortcuts = [
  C('cs-four', 20, 'What are the four triangle congruence shortcuts?', ['SSS, SAS, ASA, AAS', 'SSS, SSA, AAA, ASA', 'SAS, ASA, AAA, AAS', 'SSS, SAS, SSA, AAS'],
    'S = side, A = angle. **SSS, SAS, ASA, AAS**. SSA and AAA don\'t work.', { tables: ['shortcuts'] }),
  C('cs-not-ssa', 20, 'Which is NOT a congruence shortcut?', ['SSA', 'SAS', 'ASA', 'AAS'],
    'With the angle not between the two sides, **SSA** can build two different triangles. (Read it backwards: you can\'t prove things with it.)'),
  C('cs-not-aaa', 20, 'Which is NOT a congruence shortcut?', ['AAA', 'SSS', 'SAS', 'AAS'],
    '**AAA** proves the same shape, not the same size: a small and a huge equilateral triangle both have 60-60-60.'),
  C('cs-sas-where', 20, 'In SAS, where is the angle?', ['Between the two sides', 'Across from one of the sides', 'Anywhere'],
    'The A sits between the two S\'s in the name, and between the two sides in the triangle: the corner where they meet.'),
  C('cs-asa-def', 20, 'Two angles and the side **between** them. Which shortcut?', ['ASA', 'AAS', 'SAS', 'SSS'], 'Side between two angles: **ASA**.'),
  C('cs-aas-def', 20, 'Two angles and a side **not** between them. Which shortcut?', ['AAS', 'ASA', 'SAS', 'SSA'], 'Side not between the angles: **AAS**.'),
  diagram('cs-d-sss', 'sss', 'SSS', 'All three pairs of sides are marked: **SSS**.'),
  diagram('cs-d-sas', 'sas', 'SAS', 'Two pairs of sides, and the marked angle is where those sides meet: **SAS**.'),
  diagram('cs-d-asa', 'asa', 'ASA', 'Angles at A and C, and side AC runs between them: **ASA**.'),
  diagram('cs-d-aas', 'aas', 'AAS', 'Angles at A and C, but the marked side BC isn\'t between them: **AAS**.'),
  diagram('cs-d-ssa', 'ssa', 'Not enough to tell', 'Sides AB and BC meet at B, but the marked angle is at A: not between them. That\'s SSA, which proves nothing.'),
  diagram('cs-d-kite', 'kite', 'SSS', 'Two pairs are marked, and the shared side BC is the "invisible" third pair (reflexive): **SSS**.'),
  diagram('cs-d-vert', 'vert', 'SAS', 'Two pairs of sides are marked. The angles at C are vertical angles, which are equal and sit between those sides: **SAS**.'),
  diagram('cs-d-par', 'par', 'ASA', 'The angles at A and D are marked. The angles at C are vertical angles. Side AC lies between ∠A and ∠C: **ASA**.'),
  diagram('cs-d-perp', 'perp', 'SAS', 'AD ≅ DC is marked, both angles at D are right angles, and BD is shared: side, angle between, side: **SAS**.'),
  C('cs-inv-kite', 21, 'What is the "invisible" congruent part here?', ['BC, the shared side', 'Vertical angles at the center', '∠A ≅ ∠D'],
    'Both triangles use side BC, so it equals itself (reflexive property). Count it even though it isn\'t marked.', { figure: 'kite' }),
  C('cs-inv-vert', 21, 'What is the "invisible" congruent part here?', ['∠ACB ≅ ∠DCE (vertical angles)', 'AB ≅ ED', 'A shared side'],
    'Where two segments cross, the opposite angles are equal: vertical angles.', { figure: 'vert' }),
];

// ---------- Topic 5: Proofs (targets 22, 23) ----------
const step = (id, target, hint, statement, options, why, figure) =>
  C(id, target, `Statement: **${statement}**. Reason?`, options, why, { hint, figure });
const G22 = 'Given: AB ∥ ED, C is the midpoint of EB. Prove: ΔABC ≅ ΔDEC.';
const GBIS = 'Given: AB ≅ CB, BD bisects ∠ABC. Prove: AD ≅ CD.';
const GLMO = 'Given: LN ⊥ MO, N is the midpoint of MO. Prove: LM ≅ LO.';
const proofs = [
  step('pr-22-1', 22, G22, 'AB ∥ ED', ['Given', 'Alternate interior angles', 'Definition of midpoint', 'Vertical angles'], 'The problem says it: **Given**.', 'proof22'),
  step('pr-22-2', 22, G22, '∠ABC ≅ ∠DEC', ['Alternate interior angles', 'Vertical angles', 'Definition of midpoint', 'Reflexive property'],
    'AB ∥ ED and line EB crosses both. ∠ABC and ∠DEC are inside the parallels on opposite sides, a Z. Parallel lines make **alternate interior angles** equal.', 'proof22'),
  step('pr-22-3', 22, G22, 'BC ≅ EC', ['Definition of midpoint', 'Given', 'Vertical angles', 'Reflexive property'],
    'C is the midpoint of EB, and a midpoint makes two equal halves: **definition of midpoint**.', 'proof22'),
  step('pr-22-4', 22, G22, '∠ACB ≅ ∠DCE', ['Vertical angles', 'Alternate interior angles', 'Definition of midpoint', 'Reflexive property'],
    'AD and EB cross at C. Opposite angles in the X are **vertical angles**.', 'proof22'),
  step('pr-22-5', 22, `${G22} So far: ∠ABC ≅ ∠DEC, BC ≅ EC, ∠ACB ≅ ∠DCE.`, 'ΔABC ≅ ΔDEC', ['ASA', 'SAS', 'SSS', 'AAS'],
    'Angle B, side BC, angle C: the side is **between** the two angles, so **ASA**.', 'proof22'),
  C('pr-22-sas', 22, 'Why can\'t this proof use SAS?', ['Only one pair of sides is known', 'SAS isn\'t a real shortcut', 'Vertical angles can\'t be used in SAS', 'The triangles aren\'t congruent'],
    'SAS needs two pairs of sides. The midpoint gives only BC ≅ EC. C is the midpoint of **EB**, not AD, so nothing says AC ≅ DC.', { hint: G22, figure: 'proof22' }),
  C('pr-22-mid', 22, 'C is the midpoint of EB. Which statement does that give you?', ['BC ≅ EC', 'AC ≅ DC', 'AB ≅ ED'],
    'A midpoint splits **its own** segment: EB becomes BC and EC. It says nothing about AD.', { figure: 'proof22' }),
  step('pr-bis-1', 23, GBIS, '∠ABD ≅ ∠CBD', ['Definition of angle bisector', 'Vertical angles', 'Definition of midpoint', 'Given'],
    'A bisector cuts an angle into two equal angles: **definition of angle bisector**.', 'bis'),
  step('pr-bis-2', 23, GBIS, 'BD ≅ BD', ['Reflexive property', 'Given', 'Definition of midpoint', 'CPCTC'],
    'Both triangles share BD, and it equals itself: **reflexive property**.', 'bis'),
  step('pr-bis-3', 23, GBIS, 'ΔABD ≅ ΔCBD', ['SAS', 'SSS', 'ASA', 'AAS'],
    'Side AB, angle ABD, side BD: the angle is between the two sides, so **SAS**.', 'bis'),
  step('pr-bis-4', 23, GBIS, 'AD ≅ CD', ['CPCTC', 'SAS', 'Reflexive property', 'Definition of angle bisector'],
    'The triangles are congruent now, so their matching parts are too: **CPCTC**. AD and CD are matching sides.', 'bis'),
  step('pr-lmo-1', 23, GLMO, '∠LNM ≅ ∠LNO', ['Definition of perpendicular', 'Vertical angles', 'Definition of midpoint', 'Alternate interior angles'],
    '⊥ means they meet at right angles. Both angles are 90°, so they\'re equal: **definition of perpendicular**.', 'lmo'),
  step('pr-lmo-2', 23, GLMO, 'MN ≅ ON', ['Definition of midpoint', 'Given', 'Reflexive property', 'CPCTC'],
    'N is the midpoint of MO: two equal halves.', 'lmo'),
  step('pr-lmo-3', 23, GLMO, 'LN ≅ LN', ['Reflexive property', 'Given', 'Definition of midpoint', 'Vertical angles'], 'A shared side equals itself: **reflexive property**.', 'lmo'),
  step('pr-lmo-4', 23, GLMO, 'ΔLNM ≅ ΔLNO', ['SAS', 'ASA', 'SSS', 'AAS'],
    'Side MN, right angle at N, side LN: the angle is between the sides, so **SAS**.', 'lmo'),
  step('pr-lmo-5', 23, GLMO, 'LM ≅ LO', ['CPCTC', 'SAS', 'Definition of midpoint', 'Given'],
    'After proving the triangles congruent, matching sides LM and LO are equal: **CPCTC**.', 'lmo'),
  C('pr-cpctc', 23, 'What does CPCTC stand for?',
    ['Corresponding Parts of Congruent Triangles are Congruent', 'Congruent Parts Create Triangles Congruent', 'Corresponding Points of Congruent Triangles Coincide'],
    'Once two triangles are proven congruent, every matching (corresponding) part is equal.'),
  C('pr-when', 23, 'When can you use CPCTC?', ['Only after proving the triangles congruent', 'As the first step of any proof', 'Whenever two sides look equal'],
    'CPCTC rides on the congruent-triangles line, so it always comes **after** SSS, SAS, ASA or AAS.'),
];

// ---------- Topic 6: Dilations and scale factor (targets 24, 25, 26) ----------
const grow = (id, k, word, why) => ({ id, type: 'choice', target: 24, prompt: `A scale factor of ${k} will ___ a figure.`, options: ['enlarge', 'shrink'], fixedOrder: true, answer: [word], why, tables: ['dilation'] });
const dilations = [
  grow('dl-quarter', '1/4', 'shrink', '1/4 is less than 1: every length becomes a quarter as long.'),
  grow('dl-5-4', '5/4', 'enlarge', '5/4 = 1.25, more than 1: every length grows by a quarter.'),
  grow('dl-3', '3', 'enlarge', 'More than 1: every length triples.'),
  grow('dl-0-6', '0.6', 'shrink', 'Less than 1: every length becomes 60% as long.'),
  grow('dl-2-3', '2/3', 'shrink', '2/3 is less than 1, so lengths get shorter.'),
  C('dl-1', 24, 'A scale factor of 1 will…', ['keep the figure the same size', 'shrink the figure', 'enlarge the figure'], 'Times 1 changes nothing.'),
  N('dl-len', 24, 'A triangle with sides 4, 6 and 8 is dilated by 2.5. How long is the new longest side?', '20', '8 × 2.5 = **20**. Every side is multiplied by the scale factor.'),
  N('dl-len-2', 24, 'A 7 cm segment is dilated by a scale factor of 3. How long is it now, in cm?', '21', '7 × 3 = **21 cm**.'),
  C('dl-pt-1', 25, 'Dilate the point (3, 4) by a scale factor of 2, center at the origin.', ['(6, 8)', '(5, 6)', '(1.5, 2)', '(6, 4)'],
    'With the center at the origin, multiply both coordinates: (3 · 2, 4 · 2) = **(6, 8)**.'),
  C('dl-pt-2', 25, 'Dilate (8, −4) by a scale factor of 1/2, center at the origin.', ['(4, −2)', '(16, −8)', '(8.5, −3.5)', '(4, −4)'],
    'Multiply both: (8 · ½, −4 · ½) = **(4, −2)**.'),
  C('dl-pt-3', 25, 'Dilate (−2, 5) by a scale factor of 3, center at the origin.', ['(−6, 15)', '(1, 8)', '(−6, 5)', '(6, 15)'],
    'Multiply both, signs included: (−2 · 3, 5 · 3) = **(−6, 15)**. Don\'t add 3.'),
  C('dl-tf', 25, 'True or false: rectangle ABCD was dilated by a scale factor of 2 with center point **B**.', ['False', 'True'],
    'The center is the one point that doesn\'t move, and lines through matching points (D → B → B′) start there. D stayed put, so the center is **D**, not B.', { figure: 'grid', fixedOrder: true }),
  C('dl-center', 25, 'Where is the center of this dilation?', ['D', 'B', 'A', 'C'],
    'D didn\'t move, and the dashed line through B and B′ starts at D. The center is **D**.', { figure: 'grid', fixedOrder: true }),
  N('dl-k-grid', 25, 'What scale factor takes ABCD to its image?', '2',
    'New ÷ original: A′D = 4 and AD = 2, so 4 ÷ 2 = **2**.', { figure: 'grid' }),
  C('dl-fixed', 25, 'During a dilation, the center point…', ['stays where it is', 'moves twice as far', 'moves to the origin'],
    'Everything stretches toward or away from the center, so the center itself never moves.'),
  C('dl-26a', 26, 'What is the scale factor from ΔABC to ΔDEF?', ['5/3', '3/5', '8', '2'],
    'New ÷ original, matching sides: 20 ÷ 12 = **5/3**. (15 ÷ 9 and 10 ÷ 6 are also 5/3.) More than 1, because DEF is bigger.', { figure: 'sf', tables: ['dilation'] }),
  C('dl-26b', 26, 'What is the scale factor from ΔDEF to ΔABC?', ['3/5', '5/3', '8', '1/2'],
    'Going the other way flips the fraction: 12 ÷ 20 = **3/5**. Less than 1, because ABC is smaller.', { figure: 'sf', tables: ['dilation'] }),
  N('dl-k-1', 26, 'A side is 6 before a dilation and 18 after. What is the scale factor?', '3', 'New ÷ original: 18 ÷ 6 = **3**.'),
  C('dl-k-2', 26, 'A side is 20 before a dilation and 5 after. What is the scale factor?', ['1/4', '4', '15', '1/5'],
    'New ÷ original: 5 ÷ 20 = **1/4**. It shrank, so the factor is less than 1.'),
];

// ---------- Topic 7: Similar triangles (targets 27, 28, 29) ----------
const similar = [
  N('st-nml', 27, 'ΔNML ~ ΔCDE. Find NM.', '40',
    'Letter order matches: N↔C, M↔D, L↔E. NL ↔ CE: 30 ÷ 12 = 2.5, the scale factor from CDE to NML. NM ↔ CD: 16 × 2.5 = **40**.', { figure: 'nml' }),
  N('st-abc', 27, 'ΔABC ~ ΔDEF. AB = 6, DE = 9 and BC = 8. Find EF.', '12', 'Scale factor ABC → DEF: 9 ÷ 6 = 1.5. EF matches BC: 8 × 1.5 = **12**.'),
  N('st-pqr', 27, 'ΔPQR ~ ΔSTU. PQ = 10, ST = 4 and QR = 15. Find TU.', '6', 'Scale factor PQR → STU: 4 ÷ 10 = 0.4. TU matches QR: 15 × 0.4 = **6**.'),
  N('st-ang', 27, 'ΔABC ~ ΔXYZ. ∠A = 40° and ∠B = 75°. Find ∠Z.', '65°',
    'Similar triangles have equal matching angles. ∠C = 180 − 40 − 75 = 65, and Z matches C: **65°**.'),
  N('st-prop', 28, 'Solve: x/12 = 5/4', '15', 'Cross-multiply: 4x = 60, so **x = 15**.'),
  N('st-split', 28, 'DE ∥ BC. Find x.', '30',
    'A line parallel to one side splits the other two in the same ratio: 24/20 = x/25. Cross-multiply: 20x = 600, so **x = 30**.', { figure: 'split', tables: ['similar'] }),
  N('st-split-2', 28, 'In ΔABC, DE ∥ BC with D on AB and E on AC. AD = 6, DB = 4 and AE = 9. Find EC.', '6',
    'Same ratio on both sides: 6/4 = 9/EC. Cross-multiply: 6 · EC = 36, so **EC = 6**.'),
  N('st-mirror', 28, 'A man 1.6 m tall sees the top of a flagpole in a mirror on the ground. He stands 4 m from the mirror, and the mirror is 30 m from the pole. How tall is the pole, in meters?', '12',
    'The mirror makes two similar right triangles. Height over distance matches: 1.6/4 = h/30. Cross-multiply: 4h = 48, so **h = 12 m**.'),
  N('st-shadow', 28, 'A 6 ft person casts a 4 ft shadow. At the same time, a tree casts a 20 ft shadow. How tall is the tree, in feet?', '30',
    'Same sun, similar triangles: 6/4 = h/20. Cross-multiply: 4h = 120, so **h = 30 ft**.'),
  N('st-shadow-2', 28, 'A 2 m post casts a 3 m shadow. A building casts a 36 m shadow. How tall is the building, in meters?', '24',
    '2/3 = h/36. Cross-multiply: 3h = 72, so **h = 24 m**.'),
  C('st-sss-yes', 29, 'One triangle has sides 10, 15, 20. Another has 12, 18, 24. Similar?', ['Yes, SSS similarity', 'No, the sides aren\'t equal', 'Yes, AA similarity'],
    'Divide matching sides: 10/12, 15/18 and 20/24 all equal 5/6. Every ratio matches: **SSS similarity**. (No angles are given, so not AA.)'),
  C('st-sss-no', 29, 'One triangle has sides 6, 8, 10. Another has 9, 12, 16. Similar?', ['No', 'Yes, SSS similarity', 'Yes: every side grew by 3 or 4'],
    '6/9 = 2/3 and 8/12 = 2/3, but 10/16 = 5/8. One ratio off means **not similar**. Similar sides multiply; they don\'t add.'),
  N('st-c', 29, 'Find ∠C.', '50°', '180 − 81 − 49 = **50°**.', { figure: 'tri3' }),
  N('st-w', 29, 'Find ∠W.', '69°', '180 − 30 − 81 = **69°**.', { figure: 'tri3' }),
  N('st-r', 29, 'Find ∠R.', '81°', '180 − 50 − 49 = **81°**.', { figure: 'tri3' }),
  C('st-which', 29, 'Which triangles are similar?', ['ΔCBA ~ ΔQRP by AA', 'ΔCBA ~ ΔRQP by AA', 'ΔCBA ≅ ΔQRP by AA', 'ΔCBA ~ ΔUVW by AA'],
    'Angles: C 50, B 81, A 49. Q 50, R 81, P 49. U 30, V 81, W 69. CBA and QRP match. Line the letters up by equal angles: C↔Q, B↔R, A↔P. Use ~ (same shape), not ≅ (same size).', { figure: 'tri3', tables: ['similar'] }),
  C('st-symbol', 29, 'What do similar triangles have?', ['Equal angles and proportional sides', 'Equal angles and equal sides', 'Equal sides only'],
    '~ means the same shape, any size: angles equal, sides all scaled by one factor. Equal sides too would be ≅.'),
  C('st-aa-1', 29, 'Two triangles each have a 35° angle and a 90° angle. Are they similar?', ['Yes, by AA', 'No, not enough information', 'Only if their sides are equal'],
    'Two pairs of equal angles is enough: the third angles must match too (55°). **AA**.'),
  C('st-aa-2', 29, 'One triangle has angles of 50° and 60°. Another has 50° and 70°. Are they similar?', ['Yes, by AA', 'No: 60 ≠ 70'],
    'Find the third angles: 180 − 50 − 60 = 70 and 180 − 50 − 70 = 60. Both triangles are 50°, 60°, 70°: **AA**.', { fixedOrder: true }),
];

// ---------- Topic 8: Pythagorean theorem and triangle inequality (targets 30, 31) ----------
const leg = (id, a, b, c, prompt) => N(id, 30, prompt, String(c), `a² + b² = c²: ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, so the answer is √${c * c} = **${c}**.`);
const missingLeg = (id, c, a, b) => N(id, 30, `A right triangle has hypotenuse ${c} and one leg ${a}. Find the other leg.`, String(b),
  `A leg is missing, so subtract: b² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, so b = √${b * b} = **${b}**.`);
const KIND = ['Acute', 'Right', 'Obtuse'];
const classify = (id, a, b, c) => {
  const s = a * a + b * b;
  const kind = s === c * c ? 'Right' : s > c * c ? 'Acute' : 'Obtuse';
  const cmp = s === c * c ? '=' : s > c * c ? '>' : '<';
  return { id, type: 'choice', target: 31, prompt: `Do sides ${a}, ${b} and ${c} form an acute, right or obtuse triangle?`, options: KIND, fixedOrder: true, answer: [kind],
    why: `Square the two short sides and compare with the longest: ${a}² + ${b}² = ${s}, and ${c}² = ${c * c}. ${s} ${cmp} ${c * c}, so it's **${kind.toLowerCase()}**.`, tables: ['classify'] };
};
const pythagorean = [
  N('py-a', 30, 'Find x to the nearest tenth.', '7.2',
    '4² + 6² = x², so 16 + 36 = 52 and x = √52 ≈ **7.2**. In simplest radical form, √52 = √4 · √13 = 2√13.', { figure: 'pya', tol: 0.05 }),
  C('py-a-rad', 30, 'Write x in simplest radical form.', ['2√13', '√10', '4√3', '10'],
    'x² = 16 + 36 = 52. √52 = √(4 · 13) = **2√13**. Adding the legs (4 + 6 = 10) is the classic mistake.', { figure: 'pya' }),
  N('py-b', 30, 'Find x to the nearest tenth.', '7.5',
    '15 is the hypotenuse (across from the square), so x is a leg: subtract. x² = 15² − 13² = 225 − 169 = 56, so x = √56 ≈ **7.5**.', { figure: 'pyb', tol: 0.05 }),
  C('py-b-rad', 30, 'Write x in simplest radical form.', ['2√14', '√394', '14√2', '4√14'],
    'x² = 225 − 169 = 56, and √56 = √(4 · 14) = **2√14**. √394 comes from adding (169 + 225), which treats 15 as a leg.', { figure: 'pyb' }),
  leg('py-345', 3, 4, 5, 'A right triangle has legs 3 and 4. Find the hypotenuse.'),
  leg('py-5-12', 5, 12, 13, 'A right triangle has legs 5 and 12. Find the hypotenuse.'),
  leg('py-8-15', 8, 15, 17, 'A right triangle has legs 8 and 15. Find the hypotenuse.'),
  missingLeg('py-10-6', 10, 6, 8),
  missingLeg('py-25-7', 25, 7, 24),
  N('py-ladder', 30, 'A 13 ft ladder leans against a wall. Its foot is 5 ft from the wall. How high up the wall does it reach, in feet?', '12',
    'The ladder is the hypotenuse. h² = 13² − 5² = 169 − 25 = 144, so h = **12 ft**.'),
  C('py-c', 30, 'In a² + b² = c², which side is c?', ['The hypotenuse', 'Any side', 'The shortest side'],
    'c is the **hypotenuse**: the longest side, across from the right angle.'),
  C('py-369', 31, 'Do sides 3, 6 and 9 form a triangle?', ['No', 'Yes'],
    'The two shorter sides must add to **more** than the longest: 3 + 6 = 9, not more than 9, so the sides lie flat. Use addition here, not a² + b², which only tests for a right angle.', { fixedOrder: true }),
  C('py-5710', 31, 'Do sides 5, 7 and 10 form a triangle?', ['Yes', 'No'], '5 + 7 = 12, more than 10. **Yes**.', { fixedOrder: true }),
  C('py-236', 31, 'Do sides 2, 3 and 6 form a triangle?', ['No', 'Yes'], '2 + 3 = 5, less than 6: the short sides can\'t reach. **No**.', { fixedOrder: true }),
  C('py-447', 31, 'Do sides 4, 4 and 7 form a triangle?', ['Yes', 'No'], '4 + 4 = 8, more than 7. **Yes**.', { fixedOrder: true }),
  C('py-range', 31, 'Two sides of a triangle are 4 and 18. What is the range for the third side?', ['14 < x < 22', '15 ≤ x ≤ 21', '4 < x < 18', '0 < x < 22'],
    'Between the difference and the sum: 18 − 4 = 14 and 18 + 4 = 22. Lengths like 14.5 work too, so write **14 < x < 22**, not a list of whole numbers.'),
  C('py-range-2', 31, 'Two sides of a triangle are 7 and 10. What is the range for the third side?', ['3 < x < 17', '7 < x < 10', '3 ≤ x ≤ 17', '10 < x < 17'],
    'Difference to sum: 10 − 7 = 3 and 10 + 7 = 17, so **3 < x < 17**. Not equal to either end: those make a flat line.'),
  N('py-min', 31, 'Two sides of a triangle are 5 and 11. What is the smallest whole number the third side can be?', '7',
    'The third side must be more than 11 − 5 = 6. The smallest whole number above 6 is **7**.'),
  classify('py-k-10', 10, 12, 14),
  classify('py-k-9', 9, 12, 15),
  classify('py-k-5', 5, 7, 10),
  classify('py-k-6', 6, 8, 9),
  classify('py-k-7', 7, 24, 25),
  classify('py-k-4', 4, 5, 7),
];

export default {
  id: 'geometry-10',
  grade: 10,
  subject: 'Geometry',
  title: 'Units 3 and 4',
  subtitle: 'Congruence and similarity, for the fall final',
  tables,
  figures,
  topics: [
    {
      id: 'triangle-angles', title: 'Triangle angles', summary: '15, 17',
      lesson: [
        'Almost every angle problem is one of these rules. Find the rule, write the equation, solve.',
        { table: 'triangle' },
        { figure: 'ext' },
        'Shortcut for the picture above: the outside angle at U (131°) equals the two far inside angles, V + W. So V = 131 − 57 = 74.',
      ],
      questions: triangleAngles,
    },
    {
      id: 'polygon-angles', title: 'Polygon angles', summary: '16',
      lesson: [
        'Cut a polygon into triangles from one corner and you get **n − 2** of them, each 180°.',
        { table: 'polygons' },
        'The outside angles of **any** polygon add to 360°.',
        { table: 'regular' },
      ],
      questions: polygonAngles,
    },
    {
      id: 'congruent-parts', title: 'Naming congruent parts', summary: '18, 19',
      lesson: [
        'In ΔWGT ≅ ΔAFL, **position** decides the partners: W↔A, G↔F, T↔L. So ∠W ≅ ∠A, and side WG ≅ AF.',
        'A congruence statement says the parts **match**. It never gives an angle\'s size.',
        { table: 'marks' },
      ],
      questions: congruentParts,
    },
    {
      id: 'shortcuts', title: 'Congruence shortcuts', summary: '20, 21',
      lesson: [
        { table: 'shortcuts' },
        'SSA and AAA are **not** shortcuts.',
        'Look for the "invisible" parts nobody marks: a **shared side** (reflexive) and **vertical angles** where lines cross.',
        { figure: 'kite' },
      ],
      questions: shortcuts,
    },
    {
      id: 'proofs', title: 'Proofs and CPCTC', summary: '22, 23',
      lesson: [
        'A proof is a two-column table: each statement needs a reason. Start with the givens, collect three matching parts, name the shortcut.',
        { table: 'reasons' },
        { figure: 'proof22' },
        { table: 'proof22' },
        'To prove two **sides or angles** equal, first prove the triangles congruent, then finish with **CPCTC**.',
      ],
      questions: proofs,
    },
    {
      id: 'dilations', title: 'Dilations and scale factor', summary: '24, 25, 26',
      lesson: [
        { table: 'dilation' },
        'The **center** never moves. Every point slides along a line from the center, and its distance is multiplied by the scale factor.',
        'Center at the origin: multiply both coordinates. (3, 4) by 2 → (6, 8).',
        'Reverse direction, flip the fraction: 5/3 one way is 3/5 back.',
      ],
      questions: dilations,
    },
    {
      id: 'similar', title: 'Similar triangles', summary: '27, 28, 29',
      lesson: [
        { table: 'similar' },
        '**Start × scale factor = end.** Find the factor from one pair of matching sides, then use it on the side you want.',
        'Word problems (mirrors, shadows) are two similar right triangles: height/distance = height/distance. Cross-multiply.',
      ],
      questions: similar,
    },
    {
      id: 'pythagorean', title: 'Pythagorean theorem', summary: '30, 31',
      lesson: [
        '**a² + b² = c²**, where c is the hypotenuse, across from the right angle. Missing the hypotenuse: add. Missing a leg: subtract.',
        '**Is it a triangle?** The two shorter sides must add to more than the longest. The third side is between the difference and the sum of the other two.',
        '**Acute, right or obtuse?** Use the longest side as c:',
        { table: 'classify' },
      ],
      questions: pythagorean,
    },
  ],
};
