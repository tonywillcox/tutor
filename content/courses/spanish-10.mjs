// Spanish 10: built from the class study guide (E8, F9, F10, F11) and its handouts,
// photographed 2026-11-18. `npm test` checks it.

// ---------- Verbs (handout "Verbos (Capítulo 2)", F10) ----------
// [infinitive, English, extra words that go with it on the handout]
const VERBS = [
  ['comprar', 'to buy'], ['cantar', 'to sing'], ['dibujar', 'to draw'],
  ['escuchar', 'to listen (to)', 'música'], ['bailar', 'to dance'], ['descansar', 'to rest'],
  ['hablar', 'to talk', 'por teléfono'], ['tomar', 'to drink / take', 'un refresco'],
  ['caminar', 'to walk'], ['trabajar', 'to work'], ['estudiar', 'to study'],
  ['esperar', 'to wait (for)'], ['buscar', 'to look for'], ['mirar', 'to look at / watch'],
  ['preguntar', 'to ask'], ['conversar', 'to have a conversation'], ['contestar', 'to answer'],
  ['llegar', 'to arrive'], ['llevar', 'to carry / wear'], ['viajar', 'to travel'],
  ['desayunar', 'to eat breakfast'], ['cenar', 'to eat dinner'], ['regresar', 'to return'],
  ['preparar', 'to prepare'], ['terminar', 'to finish'], ['explicar', 'to explain'],
  ['desear', 'to wish / want'], ['necesitar', 'to need'], ['enseñar', 'to teach'],
];

// Memory hooks: only ones that are true.
const HOOK = {
  comprar: 'No English look-alike. Picture a *compra*, a purchase.',
  dibujar: 'A *dibujo* is a drawing.',
  descansar: 'Des + cansar: un-tire yourself. *Cansado* means tired.',
  caminar: 'A *camino* is a path or road: you walk it.',
  trabajar: 'A *trabajo* is a job.',
  esperar: 'Also means "to hope": you wait for what you hope for.',
  buscar: 'You *search* for something lost. Not to be confused with **mirar**, to look *at*.',
  mirar: 'Like a *mirror*: you look at it. **Buscar** is to look *for*.',
  preguntar: 'A *pregunta* is a question, so preguntar is to ask one. **Contestar** answers it.',
  conversar: 'Looks like *conversation*.',
  contestar: 'The pair: **preguntar** asks, **contestar** answers.',
  llegar: 'Lle**g**ar: **g** for "got here". Don\'t mix it up with lle**v**ar (carry).',
  llevar: 'Lle**v**ar: **v** for "van", which carries things. Lle**g**ar is arrive.',
  viajar: 'A *viaje* is a trip. "Bon voyage" has the same root.',
  desayunar: '*Ayunar* means to fast. Des-ayunar is to un-fast: break-fast, the same idea as English.',
  cenar: '*La cena* is dinner.',
  regresar: 'Looks like *regress*: to go back.',
  preparar: 'Looks like *prepare*.',
  terminar: 'Looks like *terminate*: to end.',
  explicar: 'Looks like *explain*.',
  desear: 'Looks like *desire*.',
  necesitar: 'Looks like *necessary*.',
  enseñar: 'A *seña* is a sign: you show signs to teach.',
  tomar: 'Means "take", and you take a drink: *tomar un refresco*.',
  escuchar: 'Already includes "to": *escuchar música* is "to listen to music", with no extra word.',
  estudiar: 'Looks like *study*.',
  bailar: 'Like *ballet*.',
  cantar: 'Like *chant*.',
  hablar: '*Hablar por teléfono*: to talk on the phone.',
};

const ENDINGS = { yo: 'o', tu: 'as', el: 'a', nos: 'amos', ellos: 'an' };
const PERSON = {
  yo: { es: 'yo', en: 'I' },
  tu: { es: 'tú', en: 'You (informal)' },
  el: { es: 'él / ella / usted', en: 'He / She / You (formal)' },
  nos: { es: 'nosotros', en: 'We' },
  ellos: { es: 'ellos / ellas / ustedes', en: 'They / You all' },
};
const root = (v) => v.slice(0, -2);
const conj = (v, p) => root(v) + ENDINGS[p];
const verb = (inf) => VERBS.find((v) => v[0] === inf);

const tables = {
  endings: {
    title: 'Present tense -ar endings',
    cols: ['Who', 'Ending', 'Cantar'],
    rows: [
      ['yo', '-o', 'cant**o**'],
      ['tú', '-as', 'cant**as**'],
      ['él / ella / usted', '-a', 'cant**a**'],
      ['nosotros', '-amos', 'cant**amos**'],
      ['ellos / ellas / ustedes', '-an', 'cant**an**'],
    ],
  },
  gustar: {
    title: 'Who likes it',
    cols: ['Say', 'Means'],
    key: 0,
    rows: [
      ['me\u00a0gusta(n)', 'I like'],
      ['te\u00a0gusta(n)', 'you like (informal)'],
      ['le\u00a0gusta(n)', 'he / she likes, you (formal) like'],
      ['nos\u00a0gusta(n)', 'we like'],
      ['les\u00a0gusta(n)', 'they / you all like'],
    ],
  },
  gustan: {
    title: 'Gusta or gustan',
    cols: ['What is liked', 'Example'],
    key: -1,
    rows: [
      ['One thing', 'Me **gusta** la pizza.'],
      ['An action (verb)', 'Me **gusta** bailar.'],
      ['Two or more things', 'Me **gustan** los tacos.'],
    ],
  },
  tens: {
    title: 'Big numbers',
    cols: ['Number', 'Comes from', 'In words'],
    key: 2,
    rows: [
      ['40', 'cuatro', 'cuarenta'], ['50', 'cinco', 'cincuenta'], ['60', 'seis', 'sesenta'],
      ['70', 'siete', 'setenta'], ['80', 'ocho', 'ochenta'], ['90', 'nueve', 'noventa'],
      ['100', '', 'cien'],
    ],
  },
  ones: {
    title: 'Ones (for 41, 42 …)',
    cols: ['', '', ''],
    key: -1,
    rows: [['1 uno', '4 cuatro', '7 siete'], ['2 dos', '5 cinco', '8 ocho'], ['3 tres', '6 seis', '9 nueve']],
  },
};
for (const [inf, en] of VERBS) {
  tables[`v-${inf}`] = {
    title: `${inf}: ${en}`,
    cols: ['Who', inf],
    rows: Object.keys(ENDINGS).map((p) => [PERSON[p].es, `${root(inf)}**${ENDINGS[p]}**`]),
  };
}

// ---------- Topic 1: Big numbers (E8) ----------
const TENS = [
  [40, 'cuarenta', 'From **cuatro** (4). The *-enta* ending means "tens".'],
  [50, 'cincuenta', 'From **cinco** (5), plus *-uenta*. Sounds like "cinco" up front.'],
  [60, 'sesenta', 'From **seis** (6): **s**esenta has the **s** of **s**eis. Don\'t mix it up with **s**e**t**enta (70), which has the **t** of sie**t**e.'],
  [70, 'setenta', 'From **siete** (7): se**t**enta has the **t** of sie**t**e. **Sesenta** (60) is the one from seis.'],
  [80, 'ochenta', 'From **ocho** (8), plus *-enta*.'],
  [90, 'noventa', 'From **nueve** (9): nueve becomes **nov-**, like *November* (once the 9th month).'],
  [100, 'cien', 'Exactly 100 is just **cien**. (Ciento shows up in 101 and up.)'],
];
const ONES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
const tensWord = (n) => TENS.find((t) => t[0] === n)[1];
const numbers = [
  ...TENS.map(([n, w, why]) => ({ id: `n-${n}`, type: 'type', prompt: `Write **${n}** in words.`, answer: [w], why, tables: ['tens'] })),
  ...[45, 62, 77, 83, 91, 56].map((n) => {
    const t = Math.floor(n / 10) * 10, o = n % 10;
    const w = `${tensWord(t)} y ${ONES[o]}`;
    return {
      id: `n-${n}`, type: 'type', prompt: `Write **${n}** in words.`, answer: [w],
      why: `Tens, then **y** ("and"), then the ones: **${tensWord(t)}** (${t}) + **y** + **${ONES[o]}** (${o}). Three separate words.`,
      tables: ['tens', 'ones'],
    };
  }),
  { id: 'n-c70', type: 'choice', prompt: 'Which one is **70**?', options: ['sesenta', 'setenta'], answer: ['setenta'], why: TENS[3][2] },
  { id: 'n-c60', type: 'choice', prompt: 'Which one is **60**?', options: ['setenta', 'sesenta'], answer: ['sesenta'], why: TENS[2][2] },
  { id: 'n-c90', type: 'choice', prompt: '**Noventa** is …', options: ['19', '90', '9', '900'], answer: ['90'], why: TENS[5][2] },
  { id: 'n-c100', type: 'choice', prompt: '**100** is …', options: ['cien', 'ciento', 'cincuenta'], answer: ['cien'], why: TENS[6][2] },
];

// ---------- Topic 2: Me gusta / me gustan (F9) ----------
// Items from the study guide and the Gustar handout. [phrase, plural?, English]
const ITEMS = [
  ['los marcadores', true, 'markers'], ['la clase de inglés', false, 'English class'],
  ['el chocolate', false, 'chocolate'], ['las tijeras', true, 'scissors'], ['mi familia', false, 'my family'],
  ['los libros', true, 'books'], ['la clase de química', false, 'chemistry class'], ['las pruebas', true, 'tests'],
  ['la tarea', false, 'homework'], ['la biblioteca', false, 'the library'], ['las casas', true, 'houses'],
  ['los tacos', true, 'tacos'], ['la pizza', false, 'pizza'], ['las frutas', true, 'fruits'],
  ['los plátanos', true, 'bananas'], ['el brócoli', false, 'broccoli'], ['la coliflor', false, 'cauliflower'],
  ['la limonada', false, 'lemonade'], ['las verduras', true, 'vegetables'], ['la pera', false, 'the pear'],
  ['los chocolates', true, 'chocolates'],
];
const NEG = new Set(['el chocolate', 'las tijeras', 'la clase de química', 'las pruebas', 'la biblioteca', 'el brócoli', 'las verduras']);
const gustaWhy = (phrase, plural, neg) => {
  const art = phrase.split(' ')[0];
  const note = ['el', 'la', 'los', 'las'].includes(art) ? (plural ? ` (*${art}* = more than one)` : ` (*${art}* = just one)`) : '';
  const base = plural
    ? `**${phrase}** is plural${note}, so **gustan**. Gustar really means "to please": the *things* do the pleasing, so the verb matches the things, not you. "Los libros me gustan" = "the books please me."`
    : `**${phrase}** is one thing${note}, so **gusta**. Gustar really means "to please": the verb matches the *thing* that pleases you, not you.`;
  return neg ? `${base} And **no** goes before *me*: "No me gusta", never "Me no gusta".` : base;
};
const gustar = [
  ...ITEMS.map(([phrase, plural]) => {
    const neg = NEG.has(phrase);
    return {
      id: `g-${phrase.replace(/\s+/g, '-')}`, type: 'type',
      prompt: `${neg ? 'No me' : 'Me'} ___ ${phrase}.`, hint: 'gusta or gustan', lang: 'es',
      answer: [plural ? 'gustan' : 'gusta'], why: gustaWhy(phrase, plural, neg), tables: ['gustan'],
    };
  }),
  ...[['bailar', 'dance'], ['cantar', 'sing'], ['estudiar', 'study']].map(([v, en]) => ({
    id: `g-verb-${v}`, type: 'type', prompt: `Me ___ ${v}.`, hint: 'gusta or gustan', lang: 'es',
    answer: ['gusta'], why: `**${v}** is a verb (to ${en}). An action counts as one thing, so **gusta**. The handout's rule: "+1 (singular thing or verb)".`, tables: ['gustan'],
  })),
  { id: 'g-p-te', lang: 'es', type: 'type', prompt: '(A ti) ___ gusta la pizza.', hint: 'You (informal) like the pizza.', answer: ['te'], why: '**Te** = "to you" (informal). The table: me (I), **te** (you), le (he / she / you formal), nos (we), les (they).', tables: ['gustar'] },
  { id: 'g-p-nos', lang: 'es', type: 'type', prompt: '(A nosotros) ___ gustan los tacos.', hint: 'We like the tacos.', answer: ['nos'], why: '**Nos** = "to us". Note *gustan*: the tacos are plural, not "we".', tables: ['gustar'] },
  { id: 'g-p-le', lang: 'es', type: 'type', prompt: 'A Juan ___ gusta la limonada.', hint: 'Juan likes lemonade.', answer: ['le'], why: 'One other person (he, she, or formal you) takes **le**. "A Juan" just names who.', tables: ['gustar'] },
  { id: 'g-p-les', lang: 'es', type: 'type', prompt: 'A Ana y a Luis ___ gustan las frutas.', hint: 'Ana and Luis like fruit.', answer: ['les'], why: 'Two or more other people (they, you all) take **les**: le + s, plural.', tables: ['gustar'] },
  { id: 'g-p-me', lang: 'es', type: 'type', prompt: '(A mí) ___ gusta la clase de inglés.', hint: 'I like English class.', answer: ['me'], why: '**Me** = "to me". So "me gusta" literally says "it pleases me".', tables: ['gustar'] },
  { id: 'g-q1', type: 'choice', prompt: '¿Te gustan los tacos? Answer yes:', options: ['Sí, me gustan.', 'Sí, me gusta.', 'Sí, te gustan.'], answer: ['Sí, me gustan.'], why: 'Answer about **yourself**, so *te* becomes **me**. Tacos are still plural, so keep **gustan**.', tables: ['gustar'] },
  { id: 'g-q2', type: 'choice', prompt: '¿Te gusta la pizza? Answer no:', options: ['No, no me gusta.', 'No, me no gusta.', 'No, no me gustan.'], answer: ['No, no me gusta.'], why: 'The first *No* answers the question; the second **no** goes *before* me. Pizza is one thing: **gusta**.', tables: ['gustar'] },
  { id: 'g-e1', lang: 'es', type: 'choice', prompt: 'No me gustan las tijeras.', options: ["I don't like the scissors.", "The scissors don't like me.", 'I like the scissors.', "You don't like the scissors."], answer: ["I don't like the scissors."], why: 'Word for word it\'s "the scissors don\'t please me", which in English is **I don\'t like the scissors**. *Me* = I, *no* = don\'t.' },
  { id: 'g-e2', lang: 'es', type: 'choice', prompt: 'Me gustan los marcadores.', options: ['I like the markers.', 'You like the markers.', 'I like the marker.', 'The markers like me.'], answer: ['I like the markers.'], why: '*Me* = I. *Gustan* + *los marcadores*: more than one marker. "The markers please me" = **I like the markers**.' },
  { id: 'g-e3', lang: 'es', type: 'choice', prompt: 'Les gusta el chocolate.', options: ['They like chocolate.', 'He likes chocolate.', 'We like chocolate.', 'I like chocolate.'], answer: ['They like chocolate.'], why: '**Les** = to them (or to you all). *Le* would be he / she.', tables: ['gustar'] },
];

// ---------- Topic 3: Verb meanings (F10) ----------
const meanings = [
  ...VERBS.map(([inf, en, extra]) => ({
    id: `m-${inf}`, type: 'type', prompt: `**${en}**`, hint: 'Spanish infinitive',
    answer: extra ? [inf, `${inf} ${extra}`] : [inf],
    why: `${HOOK[inf] ?? ''} The infinitive is the "to ___" form, and every verb on this list ends in **-ar**.`.trim(),
  })),
  ...[
    ['llegar', ['to arrive', 'to carry / wear', 'to cry', 'to call']],
    ['llevar', ['to carry / wear', 'to arrive', 'to wash', 'to look for']],
    ['buscar', ['to look for', 'to look at / watch', 'to wait (for)', 'to ask']],
    ['mirar', ['to look at / watch', 'to look for', 'to need', 'to travel']],
    ['esperar', ['to wait (for)', 'to look for', 'to return', 'to wish / want']],
    ['preguntar', ['to ask', 'to answer', 'to explain', 'to prepare']],
    ['contestar', ['to answer', 'to ask', 'to rest', 'to finish']],
    ['desayunar', ['to eat breakfast', 'to eat dinner', 'to rest', 'to drink / take']],
    ['cenar', ['to eat dinner', 'to eat breakfast', 'to sing', 'to finish']],
    ['descansar', ['to rest', 'to dance', 'to need', 'to walk']],
    ['regresar', ['to return', 'to arrive', 'to finish', 'to carry / wear']],
    ['enseñar', ['to teach', 'to show off', 'to sing', 'to study']],
  ].map(([inf, options]) => ({ id: `mc-${inf}`, type: 'choice', prompt: `**${inf}** means …`, options, answer: [options[0]], why: HOOK[inf] })),
];

// ---------- Topic 4: -AR conjugation (F11) ----------
// Subjects a student may write before the verb. Built from the prompt's own pronoun,
// so "She draws" accepts "ella dibuja" but not "él dibuja".
const SUBJECTS = { I: ['yo'], You: ['tú'], He: ['él'], She: ['ella'], We: ['nosotros', 'nosotras'], They: ['ellos', 'ellas'] };
const ALL_SUBJECTS = { yo: ['yo'], tu: ['tú'], el: ['él', 'ella', 'usted'], nos: ['nosotros', 'nosotras'], ellos: ['ellos', 'ellas', 'ustedes'] };
const conjQ = ({ id, inf, p, prompt, hint, lang }) => {
  const answer = conj(inf, p);
  const subjects = SUBJECTS[prompt.replace(/\*/g, '').split(' ')[0]] ?? ALL_SUBJECTS[p];
  return {
    id, type: 'type', prompt, hint, lang,
    answer: [answer, ...subjects.map((s) => `${s} ${answer}`)],
    why: `Drop **-ar** from *${inf}* to get the root **${root(inf)}-**. ${PERSON[p].en} takes **-${ENDINGS[p]}**: **${answer}**. The ending alone tells who, which is why Spanish can skip the "${PERSON[p].es.split(' / ')[0]}".`,
    tables: [`v-${inf}`],
  };
};
// Study guide 26–30, then Bailar (20–25), then the handout's practice verbs.
const guide = [
  ['buscar', 'yo', 'I look for'], ['dibujar', 'el', 'She draws'], ['conversar', 'ellos', 'They have a conversation'],
  ['enseñar', 'el', 'He teaches'], ['viajar', 'tu', 'You (informal) travel'],
].map(([inf, p, en], i) => conjQ({ id: `c-sg-${i}`, inf, p, prompt: `**${en}**`, hint: 'one verb, conjugated' }));
const bailar = Object.keys(ENDINGS).map((p) =>
  conjQ({ id: `c-bailar-${p}`, inf: 'bailar', p, prompt: `**bailar**: ${PERSON[p].es}`, hint: 'to dance', lang: 'es' }));
const PRACTICE = [
  ['comprar', 'nos'], ['escuchar', 'tu'], ['caminar', 'ellos'], ['estudiar', 'yo'], ['llegar', 'el'],
  ['desear', 'el'], ['desear', 'ellos'], ['enseñar', 'yo'], ['terminar', 'nos'], ['trabajar', 'tu'],
  ['esperar', 'el'], ['cantar', 'ellos'], ['necesitar', 'yo'], ['preparar', 'nos'], ['llevar', 'tu'],
  ['regresar', 'ellos'], ['contestar', 'yo'], ['explicar', 'el'], ['mirar', 'nos'], ['desayunar', 'tu'],
  ['cenar', 'ellos'], ['preguntar', 'el'], ['hablar', 'yo'], ['tomar', 'nos'], ['descansar', 'ellos'],
];
const third = (phrase) => {
  const [w, ...rest] = phrase.split(' ');
  const v = w === 'have' ? 'has' : /(ch|sh|s|x)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
  return [v, ...rest].join(' ');
};
const WHO = { yo: 'I', tu: 'You (informal)', nos: 'We', ellos: 'They' };
const practice = PRACTICE.map(([inf, p], i) => {
  const base = inf === 'mirar' ? 'watch' : verb(inf)[1].replace(/^to /, '').split(' / ')[0].replace(/ \(.*\)/, '');
  const en = p === 'el' ? `${i % 2 ? 'She' : 'He'} ${third(base)}` : `${WHO[p]} ${base}`;
  return conjQ({ id: `c-${inf}-${p}`, inf, p, prompt: `**${en}**`, hint: inf });
});
const endingQs = Object.keys(ENDINGS).map((p) => ({
  id: `c-end-${p}`, type: 'choice', prompt: `Which ending goes with **${PERSON[p].es}**?`,
  options: ['-o', '-as', '-a', '-amos', '-an'], fixedOrder: true, answer: [`-${ENDINGS[p]}`],
  why: { yo: '**-o** = I. Think "y**o**" ends in o too.', tu: '**-as** = you (informal). The **s** marks "you", the person you\'re talking to.', el: '**-a** = he / she / you (formal): just the root plus *a*.', nos: '**-amos** = we. Only nosotros gets the long ending.', ellos: '**-an** = they / you all. The **n** marks more than one other person.' }[p],
  tables: ['endings'],
}));
const bailarMeaning = {
  id: 'c-bailar-en', type: 'type', prompt: '**Bailar** = ___', hint: 'Write the meaning in English', answer: ['to dance', 'dance'],
  why: 'Bailar is **to dance**. Hook: it sounds like *ballet*.',
};
const conjugation = [...guide, bailarMeaning, ...bailar, ...endingQs, ...practice];

// ---------- Topic 5: Say what they do (speaking section) ----------
const SCENES = [
  ['Ana dances.', 'Ana baila', 'bailar', 'el'],
  ['Luis and Marta walk.', 'Luis y Marta caminan', 'caminar', 'ellos'],
  ['Carlos talks on the phone.', 'Carlos habla por teléfono', 'hablar', 'el'],
  ['We study.', 'Nosotros estudiamos', 'estudiar', 'nos'],
  ['I listen to music.', 'Yo escucho música', 'escuchar', 'yo'],
  ['The students draw.', 'Los estudiantes dibujan', 'dibujar', 'ellos', ['Las estudiantes dibujan']],
  ['She drinks a soda.', 'Ella toma un refresco', 'tomar', 'el'],
  ['They eat dinner.', 'Ellos cenan', 'cenar', 'ellos'],
  ['The teacher explains.', 'La profesora explica', 'explicar', 'el', ['El profesor explica', 'La maestra explica', 'El maestro explica']],
  ['You (informal) sing.', 'Tú cantas', 'cantar', 'tu'],
  ['Ana and I rest.', 'Ana y yo descansamos', 'descansar', 'nos'],
  ['He works.', 'Él trabaja', 'trabajar', 'el'],
];
const PRONOUNS = ['Yo', 'Tú', 'Él', 'Ella', 'Nosotros', 'Ellos'];
const scenes = SCENES.map(([en, es, inf, p, alts = []], i) => {
  const words = es.split(' ');
  // "Ella toma…" can drop the pronoun; a name can't, or you lose who.
  const dropped = PRONOUNS.includes(words[0]) ? [words.slice(1).join(' ')] : [];
  return {
    id: `s-${i}`, type: 'type', prompt: `**${en}**`, hint: 'Say it in Spanish',
    answer: [es, ...alts, ...dropped],
    why: `Who's doing it? ${PERSON[p].en}. So **${inf}** → root **${root(inf)}-** + **-${ENDINGS[p]}** = **${conj(inf, p)}**. ${p === 'nos' && words.includes('y') ? '"Ana y yo" includes you, so it\'s *we* (nosotros), just like "Ana y yo" on the handout.' : ''}`.trim(),
    tables: [`v-${inf}`],
  };
});

const course = {
  id: 'spanish-10',
  grade: 10,
  subject: 'Spanish',
  title: 'Spanish\u00a010',
  subtitle: 'Numbers, gustar, -ar verbs',
  lang: 'es',
  keys: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  tables,
  topics: [
    {
      id: 'numbers', fix: ["Each ten comes from its digit + **-enta**: cuatro → cuarenta, ocho → ochenta.", "In between: ten + **y** + one: 45 = cuarenta **y** cinco."], title: 'Big numbers', summary: 'E8',
      lesson: [
        'Each ten is built from its single digit plus **-enta** (or *-uenta*). Know the digit and you can build the ten.',
        { table: 'tens' },
        'The two that get mixed up: **s**esenta (60) has the s of **s**eis; se**t**enta (70) has the t of sie**t**e.',
        'For numbers in between, say the ten, then **y**, then the one: 45 = **cuarenta y cinco**.',
      ],
      questions: numbers,
    },
    {
      id: 'gustar', fix: ["Gustar works backwards: \"Me gusta la pizza\" = \"pizza pleases **me**\".", "One thing or a verb → **gusta**. Two or more things → **gustan**. **No** goes before me."], title: 'Me gusta / me gustan', summary: 'F9',
      lesson: [
        '**Gustar** means "to please". "Me gusta la pizza" literally says *pizza pleases me*. So the verb matches the **thing**, not the person.',
        { table: 'gustan' },
        'The little word in front says *who* is pleased. "A mí", "a ti" or "a Juan" can go first to make it extra clear.',
        { table: 'gustar' },
        '**No** goes in front of the little word: *No me gusta*, never *Me no gusta*.',
      ],
      questions: gustar,
    },
    {
      id: 'verbs', fix: ["Most verbs look like their English cousin (preparar = prepare). For the rest, use the memory hook below."], title: 'Verb meanings', summary: 'F10',
      lesson: [
        'Every verb on the Chapter 2 list is an infinitive, the "to ___" form, and ends in **-ar**.',
        'Watch the look-alikes: **llegar** (arrive) vs **llevar** (carry); **buscar** (look *for*) vs **mirar** (look *at*); **preguntar** (ask) vs **contestar** (answer); **desayunar** (breakfast) vs **cenar** (dinner).',
      ],
      questions: meanings,
    },
    {
      id: 'conjugation', fix: ["**Step 1:** cross off **-ar**. **Step 2:** add the ending for who: -o · -as · -a · -amos · -an."], title: 'Conjugating -ar verbs', summary: 'F11',
      lesson: [
        '**Step 1:** cross off **-ar** to find the root: cantar → **cant-**.',
        '**Step 2:** add the ending for *who* is doing it. The ending carries the meaning, so the subject word (yo, tú…) is optional.',
        { table: 'endings' },
        'Vosotros (cantáis) is crossed out on the handout, so it\'s left out here.',
      ],
      questions: conjugation,
    },
    {
      id: 'speaking', fix: ["Ask **who** is doing it, pick the ending, then say the sentence: one person **-a**, a group **-an**, you + someone **-amos**."], title: 'Say what they do', summary: 'Speaking',
      lesson: [
        'The test has a speaking section about what people do in pictures. Ask: **who** is doing it? Pick the ending, then say the sentence.',
        'One person (Ana, he, she, the teacher) → **-a**. Two or more (Luis y Marta, they) → **-an**. You plus someone (Ana y yo) → **-amos**.',
      ],
      questions: scenes,
    },
  ],
};

export default course;
