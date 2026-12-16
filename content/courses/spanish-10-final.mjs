// Spanish 1 fall final (Chapters 1–3): built from the class "Practice Sheets, Spanish 1, December 2026", pasted 2026-12-15,
// and the official "Fall Study Guide '26-27" with its linked lists (see ../lib/spanish-final-guide.mjs). Answers are worked here, not copied from the student's handwritten ones (several were wrong).
// Help gives the English of whatever Spanish is on screen (prompt and choices). Using it means that question
// doesn't count. A question with no Spanish on screen ("**Monday**") has nothing to translate: noHelp.
// `npm test` checks it.

import { tables as guideTables, topics as guideTopics } from '../lib/spanish-final-guide.mjs';
import { num, UNITS, TENS } from '../lib/spanish-kit.mjs';

// Typed answer. `answers` lists every accepted form; the first is the one shown.
const T = (id, prompt, answers, why, help, more = {}) => ({ id, type: 'type', prompt, answer: answers, why, help, ...more });
// Choice: the first option is the answer; the app shuffles them unless fixedOrder.
const C = (id, prompt, options, why, help, more = {}) => ({ id, type: 'choice', prompt, options, answer: [options[0]], why, help, ...more });

// Help for Spanish choices: each one in English. `extra` translates Spanish in the prompt.
const gloss = (options, en, extra = '') => [extra, ...options.map((o) => `${o} = ${en[o]}`)].filter(Boolean).join(' · ');

const tables = {
  tuUsted: {
    title: 'Tú or usted',
    cols: ['Talking to', 'Use'],
    rows: [
      ['A friend, classmate, little brother or sister, a pet', 'tú'],
      ['A teacher, the principal, a stranger, a famous adult', 'usted'],
    ],
  },
  presento: {
    title: 'Introducing someone',
    cols: ['Talking to', 'Say'],
    rows: [
      ['A friend (tú)', '**Te** presento a…'],
      ['A teacher or adult (usted)', '**Le** presento a…'],
      ['A group (ustedes)', '**Les** presento a…'],
    ],
  },
  // Grids: singular left, plural right; masculine and feminine rows where it changes.
  personGrid: {
    title: 'Subject pronouns',
    grid: true,
    cols: ['Singular', 'Plural'],
    rows: [
      ['**yo** (I)', '**nosotros** / **nosotras** (we)'],
      ['**tú** (you)', '**vosotros** / **vosotras** (you all, Spain)'],
      ['**usted** (you, formal)', '**ustedes** (you all)'],
      ['**él** (he) / **ella** (she)', '**ellos** / **ellas** (they)'],
    ],
  },
  pronounGrid: {
    title: 'Boys and girls',
    grid: true,
    cols: ['', 'Singular', 'Plural'],
    rows: [
      ['Masculine', '**él** (he)', ['**nosotros** (we)', '**vosotros** (you all, Spain)', '**ellos** (they)']],
      ['Feminine', '**ella** (she)', ['**nosotras** (we)', '**vosotras** (you all, Spain)', '**ellas** (they)']],
    ],
  },
  ser: {
    title: 'Ser: to be',
    grid: true,
    cols: ['Singular', 'Plural'],
    rows: [
      ['yo **soy**', 'nosotros **somos**'], ['tú **eres**', 'vosotros **sois** (Spain)'], ['él / ella / usted **es**', 'ellos / ellas / ustedes **son**'],
    ],
  },
  time: {
    title: 'Telling time',
    cols: ['Clock', 'Say'],
    rows: [
      ['1:00', 'Es **la una**.'], ['3:00', 'Son **las tres**.'], [':15', 'y **cuarto** (or y quince)'],
      [':30', 'y **media** (or y treinta)'], [':45', 'y cuarenta y cinco, or the next hour **menos cuarto**'],
      ['AM', 'de la **mañana**'], ['PM until dark', 'de la **tarde**'], ['PM after dark', 'de la **noche**'],
    ],
  },
  teens: {
    title: '11 to 29',
    cols: ['Number', 'In words'],
    rows: [
      ['11, 12, 13', 'once, doce, trece'], ['14, 15', 'catorce, quince'],
      ['16 to 19', 'dieci + one: dieciséis, diecisiete…'], ['20', 'veinte'], ['21 to 29', 'veinti + one: veintiuno, veintidós…'],
    ],
  },
  tens: {
    title: 'The tens',
    cols: ['Number', 'In words'],
    rows: [['30', 'treinta'], ['40', 'cuarenta'], ['50', 'cincuenta'], ['60', 'sesenta'], ['70', 'setenta'], ['80', 'ochenta'], ['90', 'noventa'], ['100', 'cien']],
  },
  articles: {
    title: '"The"',
    grid: true,
    cols: ['', 'Singular', 'Plural'],
    rows: [['Masculine', '**el**', '**los**'], ['Feminine', '**la**', '**las**']],
  },
  articlesA: {
    title: '"A" and "some"',
    grid: true,
    cols: ['', 'Singular', 'Plural'],
    rows: [['Masculine', '**un**', '**unos**'], ['Feminine', '**una**', '**unas**']],
  },
  gustar: {
    title: 'Who likes it',
    cols: ['Say', 'Means'],
    key: 0,
    rows: [
      ['me gusta(n)', 'I like'], ['te gusta(n)', 'you like'], ['le gusta(n)', 'he / she likes, you (formal) like'],
      ['nos gusta(n)', 'we like'], ['les gusta(n)', 'they / you all like'],
    ],
  },
  gustan: {
    title: 'Gusta or gustan',
    cols: ['What is liked', 'Example'],
    key: -1,
    rows: [['One thing or an action', 'Me **gusta** la pizza.'], ['Two or more things', 'Me **gustan** los tacos.']],
  },
  endings: {
    title: '-ar endings: hablar',
    grid: true,
    cols: ['Singular', 'Plural'],
    rows: [
      ['yo habl**o**', 'nosotros habl**amos**'], ['tú habl**as**', 'vosotros habl**áis** (Spain)'], ['él / ella / usted habl**a**', 'ellos / ellas / ustedes habl**an**'],
    ],
  },
  hay: {
    title: 'Hay',
    cols: ['Spanish', 'English'],
    key: 0,
    rows: [['Hay un libro.', 'There is a book.'], ['Hay tres libros.', 'There are three books.'], ['¿Cuántos libros hay?', 'How many books are there?'], ['No hay libros.', 'There are no books.']],
  },
  questions: {
    title: 'Question words',
    cols: ['Spanish', 'English'],
    key: 0,
    rows: [
      ['¿Quién?', 'Who?'], ['¿Qué?', 'What?'], ['¿Dónde?', 'Where?'], ['¿Cuándo?', 'When?'], ['¿Por qué?', 'Why?'],
      ['¿Cuál?', 'Which?'], ['¿Cómo?', 'How?'], ['¿Cuántos? ¿Cuántas?', 'How many?'],
    ],
  },
  days: {
    title: 'Days',
    cols: ['Spanish', 'English'],
    key: 0,
    rows: [['lunes', 'Monday'], ['martes', 'Tuesday'], ['miércoles', 'Wednesday'], ['jueves', 'Thursday'], ['viernes', 'Friday'], ['sábado', 'Saturday'], ['domingo', 'Sunday']],
  },
  months: {
    title: 'Months',
    cols: ['', ''],
    key: -1,
    rows: [['enero', 'julio'], ['febrero', 'agosto'], ['marzo', 'septiembre'], ['abril', 'octubre'], ['mayo', 'noviembre'], ['junio', 'diciembre']],
  },
  colors: {
    title: 'Colors',
    cols: ['Spanish', 'English'],
    key: 0,
    rows: [
      ['rojo', 'red'], ['anaranjado', 'orange'], ['amarillo', 'yellow'], ['verde', 'green'], ['azul', 'blue'], ['morado', 'purple'],
      ['rosado', 'pink'], ['marrón / café', 'brown'], ['negro', 'black'], ['blanco', 'white'], ['gris', 'gray'],
    ],
  },
  greet: {
    title: 'Hello and goodbye',
    cols: ['Hello', 'Goodbye'],
    key: -1,
    rows: [['Hola', 'Adiós'], ['Buenos días', 'Hasta luego'], ['Buenas tardes', 'Hasta mañana'], ['¿Qué tal?', 'Nos vemos'], ['¿Cómo estás?', 'Chau / Cuídate']],
  },
};

// ---------- 1. Subject pronouns ----------
const pronounWhy = (es, en) => `**${es}** = ${en}. ${tablesNote}`;
const tablesNote = 'The -os forms (nosotros, ellos) cover boys or a mixed group; -as forms only all girls.';
const pronouns = [
  T('p-yo', '**I**', ['yo'], '**Yo** = I. Lowercase in Spanish, unlike English "I".', 'Write the Spanish word for "I".'),
  T('p-tu', '**you** (talking to a friend)', ['tú'], '**Tú** needs the accent. *Tu* without it means "your".', 'Write the Spanish word for "you" when talking to a friend.'),
  T('p-el', '**he**', ['él'], '**Él** needs the accent. *El* without it means "the".', 'Write the Spanish word for "he".'),
  T('p-ella', '**she**', ['ella'], '**Ella** = she.', 'Write the Spanish word for "she".'),
  T('p-nosotros', '**we** (you and your brother)', ['nosotros'], pronounWhy('Nosotros', 'we'), 'Write the Spanish word for "we", for a group that includes a boy.'),
  T('p-nosotras', '**we** (a group of only girls)', ['nosotras'], pronounWhy('Nosotras', 'we, all girls'), 'Write the Spanish word for "we", for a group of only girls.'),
  T('p-ellos', '**they** (Ana and Luis)', ['ellos'], 'One boy in the group makes it **ellos**. ' + tablesNote, 'Write the Spanish word for "they", for a girl and a boy.'),
  T('p-ellas', '**they** (Ana and Elena)', ['ellas'], 'All girls: **ellas**.', 'Write the Spanish word for "they", for two girls.'),
  T('p-usted', '**you** (talking to your teacher)', ['usted'], '**Usted** is the polite "you" for adults you respect.', 'Write the polite Spanish word for "you", for a teacher.'),
  T('p-ustedes', '**you all**', ['ustedes'], '**Ustedes** = you all (y\'all), for any group.', 'Write the Spanish word for "you all".'),
  C('p-c-nosotras', '**nosotras** means…', ['we (all girls)', 'we (boys or mixed)', 'they (all girls)', 'you all'], pronounWhy('Nosotras', 'we, all girls'), 'Pick what "nosotras" means.'),
  C('p-c-ustedes', '**ustedes** means…', ['you all', 'you (formal)', 'they', 'we'], '**Ustedes** = you all. **Usted** (no -es) is one person, formal.', 'Pick what "ustedes" means.'),
  C('p-c-usted', '**usted** means…', ['you (formal)', 'you all', 'he', 'I'], '**Usted** = you, polite. Add **-es** for more than one: ustedes.', 'Pick what "usted" means.'),
  C('p-c-ellas', '**ellas** means…', ['they (all girls)', 'she', 'they (boys or mixed)', 'we (all girls)'], '**Ellas** = they, all girls. **Ella** (no s) is one girl.', 'Pick what "ellas" means.'),
  C('p-c-ellos', 'Three girls and one boy are…', ['ellos', 'ellas', 'nosotras', 'ustedes'], 'One boy in the group makes it **ellos**.', 'Pick the word for "they" when the group is three girls and one boy.'),
];
for (const q of pronouns) q.tables ??= ['personGrid'];

// ---------- 2. Tú or usted, and introductions ----------
const formal = [
  ...[
    ['Taylor Swift', 'usted', 'A famous adult you don\'t know: **usted**.'],
    ['your little sister', 'tú', 'Family your age or younger: **tú**.'],
    ['Barack Obama', 'usted', 'An important adult you don\'t know: **usted**.'],
    ['your math teacher', 'usted', 'Teachers get **usted**: it shows respect.'],
    ['your best friend', 'tú', 'Friends get **tú**.'],
    ['the principal', 'usted', 'An adult in charge: **usted**.'],
    ['a classmate', 'tú', 'Someone your age at school: **tú**.'],
    ['a store clerk you don\'t know', 'usted', 'An adult stranger: **usted**.'],
    ['your dog', 'tú', 'Pets get **tú**.'],
  ].map(([who, ans, why], i) => C(`f-tu-${i}`, `Talking to **${who}**: tú or usted?`, ans === 'tú' ? ['tú', 'usted'] : ['usted', 'tú'], why,
    `"Tú" is the friendly "you". "Usted" is the polite "you". Which fits talking to ${who}?`, { fixedOrder: true, tables: ['tuUsted'] })),
  C('f-pres-teacher', 'Introduce your friend César to **your teacher**:', ['Le presento a mi amigo César.', 'Te presento a mi amigo César.', 'Les presento a mi amigo César.'],
    'A teacher gets usted, so **le** presento.', 'Pick the polite way to say "Let me introduce my friend César" to your teacher.', { tables: ['presento'] }),
  C('f-pres-friend', 'Introduce your classmate Elsa to **a friend**:', ['Te presento a Elsa.', 'Le presento a Elsa.', 'Les presento a Elsa.'],
    'A friend gets tú, so **te** presento.', 'Pick the friendly way to say "Let me introduce Elsa" to a friend.', { tables: ['presento'] }),
  C('f-pres-group', 'Introduce Elsa to **your parents**:', ['Les presento a Elsa.', 'Le presento a Elsa.', 'Te presento a Elsa.'],
    'Two or more people get ustedes, so **les** presento.', 'Pick how to say "Let me introduce Elsa" to two people at once.', { tables: ['presento'] }),
  T('f-blank-te', '___ presento a mi amiga Ana.', ['te'], 'Talking to a friend (tú): **te** presento.', 'Fill in the blank: "Let me introduce my friend Ana", said to a friend.', { hint: 'Said to a friend', lang: 'es', tables: ['presento'] }),
  T('f-blank-le', '___ presento a mi mamá.', ['le'], 'Talking to a teacher (usted): **le** presento.', 'Fill in the blank: "Let me introduce my mom", said to your teacher.', { hint: 'Said to your teacher', lang: 'es', tables: ['presento'] }),
  C('f-gusto', 'Someone says "**Mucho gusto.**" You answer…', ['Igualmente.', 'De nada.', 'Hasta luego.', 'Lo siento.'],
    '"Mucho gusto" = nice to meet you. "**Igualmente**" = likewise. (Encantado / encantada works too.)', '"Mucho gusto" means "Nice to meet you." Pick the reply that means "Likewise."'),
  C('f-name-formal', 'Ask **your teacher** her name:', ['¿Cómo se llama usted?', '¿Cómo te llamas?', '¿Cómo se llaman?'],
    'Usted takes **se llama**. *Te llamas* is for a friend.', 'Pick the polite way to ask "What is your name?"'),
  C('f-estas', 'Ask **a friend** how they are:', ['¿Cómo estás?', '¿Cómo está usted?', '¿Cómo están ustedes?'],
    'A friend gets tú: **estás**. *Está usted* is for an adult.', 'Pick the friendly way to ask "How are you?"'),
];

// ---------- 3. Ser ----------
const SER = [['yo', 'soy'], ['tú', 'eres'], ['él', 'es'], ['ella', 'es'], ['usted', 'es'], ['nosotros', 'somos'], ['ellos', 'son'], ['ellas', 'son'], ['ustedes', 'son']];
const SER_EN = { yo: 'I am', tú: 'you are', él: 'he is', ella: 'she is', usted: 'you (formal) are', nosotros: 'we are', ellos: 'they are', ellas: 'they (all girls) are', ustedes: 'you all are' };
const ser = [
  ...SER.map(([p, f]) => T(`s-${p}`, `**ser**: ${p}`, [f, `${p} ${f}`], `**${p} ${f}** = ${SER_EN[p]}. Ser is irregular: these forms have to be memorized.`,
    `Write the form of "to be" for "${p}": ${SER_EN[p]}.`, { hint: 'to be', lang: 'es', tables: ['ser'] })),
  T('s-fill-yo', 'Yo ___ de California.', ['soy'], 'Yo → **soy**.', 'Fill in "am": "I am from California."', { lang: 'es', tables: ['ser'] }),
  T('s-fill-ben', 'Ben ___ de Ohio.', ['es'], 'One other person → **es**.', 'Fill in "is": "Ben is from Ohio."', { lang: 'es', tables: ['ser'] }),
  T('s-fill-ana', 'Ana y yo ___ estudiantes.', ['somos'], '"Ana y yo" includes you: we → **somos**.', 'Fill in "are": "Ana and I are students."', { lang: 'es', tables: ['ser'] }),
  T('s-fill-tu', '¿De dónde ___ tú?', ['eres'], 'Tú → **eres**.', 'Fill in "are": "Where are you from?"', { lang: 'es', tables: ['ser'] }),
  T('s-fill-ellos', 'Ellos ___ mis amigos.', ['son'], 'They → **son**.', 'Fill in "are": "They are my friends."', { lang: 'es', tables: ['ser'] }),
  C('s-c-somos', '**We are** students.', ['Somos estudiantes.', 'Son estudiantes.', 'Es estudiantes.', 'Soy estudiantes.'], 'We → **somos**.', 'Pick the Spanish for "We are students."', { tables: ['ser'] }),
];

// ---------- 4. La hora ----------
const hourWord = (h) => (h === 1 ? 'la una' : `las ${num(h)}`);
const lead = (h) => (h === 1 ? 'Es' : 'Son');
// Every accepted way to say h:m with a part of day. The first is the one shown.
function sayTime(h, m, parts) {
  const next = h === 12 ? 1 : h + 1;
  const forms = [];
  const add = (hh, rest) => parts.forEach((p) => forms.push(`${lead(hh)} ${hourWord(hh)}${rest} ${p}`));
  if (m === 0) { add(h, ''); add(h, ' en punto'); }
  else if (m === 15) { add(h, ' y cuarto'); add(h, ' y quince'); }
  else if (m === 30) { add(h, ' y media'); add(h, ' y treinta'); }
  else add(h, ` y ${num(m)}`);
  if (m > 30) {
    if (m === 45) { add(next, ' menos cuarto'); add(next, ' menos quince'); }
    else add(next, ` menos ${num(60 - m)}`);
  }
  return forms;
}
const MAN = 'de la mañana', TAR = 'de la tarde', NOC = 'de la noche';
const TIMES = [
  ['3:15 AM', 3, 15, [MAN], ':15 is **y cuarto** (a quarter) or y quince. AM is **de la mañana**.'],
  ['5:30 AM', 5, 30, [MAN], ':30 is **y media** (half) or y treinta.'],
  ['7:45 PM', 7, 45, [NOC, TAR], ':45 is y cuarenta y cinco, or **las ocho menos cuarto** (a quarter to eight). 7:45 PM: de la noche once it\'s dark; de la tarde is accepted too.'],
  ['2:10 PM', 2, 10, [TAR], 'PM in the afternoon is **de la tarde**, not de la mañana.'],
  ['10:05 PM', 10, 5, [NOC], 'Late evening is **de la noche**.'],
  ['1:00 PM', 1, 0, [TAR], 'One o\'clock is singular: **Es la una**, not *Son las una*.'],
  ['1:20 AM', 1, 20, [MAN], 'One o\'clock: **Es la una**, even with minutes after it.'],
  ['11:50 AM', 11, 50, [MAN], ':50 is y cincuenta, or the next hour **menos diez**.'],
  ['4:40 PM', 4, 40, [TAR], ':40 is y cuarenta, or the next hour **menos veinte**.'],
  ['9:25 PM', 9, 25, [NOC], 'Veinticinco is one word.'],
  ['6:00 AM', 6, 0, [MAN], 'On the hour, just the hour: **Son las seis**. *En punto* (sharp) is optional.'],
  ['8:30 AM', 8, 30, [MAN], ':30 is **y media**.'],
];
const timeQs = TIMES.map(([clock, h, m, parts, why]) => T(`t-${h}-${m}-${clock.slice(-2)}`, `**${clock}**`, sayTime(h, m, parts),
  why, `Write "It is ${clock}" as a sentence. mañana = morning, tarde = afternoon, noche = night.`,
  { hint: 'A full sentence, with mañana, tarde or noche', lang: 'es', tables: ['time'], set: `time-${clock}` }));
const time = [
  ...timeQs,
  T('t-noon', '**12:00 noon**', ['Es mediodía', 'Es el mediodía', 'Son las doce del mediodía', 'Son las doce', 'Son las doce del día', 'Son las doce en punto'],
    'Noon is **Es mediodía** (or Son las doce).', 'Write "It is noon" in Spanish.', { lang: 'es', tables: ['time'] }),
  C('t-c-una', 'It\'s 1:00.', ['Es la una.', 'Son las una.', 'Es las una.', 'Son la una.'], 'One is singular, so **Es la una**. Every other hour is plural: Son las dos.', 'Pick the right way to say "It\'s one o\'clock."', { tables: ['time'] }),
  C('t-c-tarde', 'It\'s 2:10 **PM**.', ['Son las dos y diez de la tarde.', 'Son las dos y diez de la mañana.', 'Son las dos y diez de la noche.'], 'Afternoon is **de la tarde**. Mañana is morning.', 'Pick "It\'s 2:10 in the afternoon."', { tables: ['time'], set: 'time-2:10 PM' }),
  C('t-c-que', '**¿Qué hora es?** means…', ['What time is it?', 'How are you?', 'What day is it?', 'Where is it?'], '**Hora** = hour, time.', 'Pick the English for "¿Qué hora es?"'),
  C('t-c-media', '**Y media** means…', [':30', ':15', ':45', ':00'], '**Media** = half: half past.', 'Pick what "y media" means on a clock.'),
];

// ---------- 5. Numbers ----------
const numWhy = (n) => n < 16 ? `11 to 15 have their own names: ${['once', 'doce', 'trece', 'catorce', 'quince'].map((w) => (w === num(n) ? `**${w}**` : w)).join(', ')}.`
  : n < 20 ? '16 to 19 are **dieci** + the one, one word: dieciséis (accent), diecisiete…'
    : n < 30 ? '21 to 29 are **veinti** + the one, one word: veintidós and veintitrés and veintiséis take accents.'
      : n === 100 ? 'Exactly 100 is **cien**.' : n % 10 === 0 ? `Tens are one word: **${num(n)}**. From 31 on it's three words: treinta y uno.` : `From 31 on it's three words: the ten, **y**, the one: **${num(n)}**.`;
const numbers = [
  ...[73, 14, 42, 27, 11, 39, 15, 12, 16, 22, 26, 30, 58, 66, 85, 99, 100].map((n) => T(`n-${n}`, `Write **${n}** in words.`, [num(n)], numWhy(n),
    `Write the number ${n} as a Spanish word.`, { tables: [n < 30 ? 'teens' : 'tens'] })),
  C('n-c-15', 'Which one is **15**?', ['quince', 'cinco', 'cincuenta', 'catorce'], 'Cinco is 5 and cincuenta is 50; **quince** is 15.', 'Pick the Spanish word for 15.', { tables: ['teens'] }),
  C('n-c-60', 'Which one is **60**?', ['sesenta', 'setenta', 'seis', 'dieciséis'], '**S**esenta has the s of **s**eis. Se**t**enta (70) has the t of sie**t**e.', 'Pick the Spanish word for 60.', { tables: ['tens'] }),
  C('n-c-12', '**Doce** is…', ['12', '2', '20', '10'], 'Dos is 2, **doce** is 12, veinte is 20.', 'Pick the number "doce".', { tables: ['teens'] }),
];

// ---------- 6. Articles ----------
const DEF = { m1: 'el', f1: 'la', m2: 'los', f2: 'las' };
const INDEF = { m1: 'un', f1: 'una', m2: 'unos', f2: 'unas' };
const NOUNS = [
  // [noun, gender+count, English, why]
  ['libro', 'm1', 'book'], ['vasos', 'm2', 'glasses'], ['computadoras', 'f2', 'computers'], ['cuaderno', 'm1', 'notebook'],
  ['teléfono', 'm1', 'phone', 'Ends in -o: masculine.'], ['marcador', 'm1', 'marker', 'Ends in a consonant, and it\'s masculine: el marcador. Not *marcadora*.'],
  ['mochila', 'f1', 'backpack'], ['sillas', 'f2', 'chairs'], ['lápiz', 'm1', 'pencil', 'Ends in -z, and it\'s masculine: el lápiz, plural los lápices.'],
  ['papeles', 'm2', 'papers', 'Papel is masculine; plural adds -es: los papeles.'], ['clase', 'f1', 'class', 'Ends in -e, and it\'s feminine: la clase. Some words have to be memorized.'],
  ['escritorio', 'm1', 'desk'], ['chica', 'f1', 'girl'], ['maleta', 'f1', 'suitcase'], ['personas', 'f2', 'people', 'Persona is always feminine, even for a boy.'],
  ['chicos', 'm2', 'boys'], ['calculadora', 'f1', 'calculator'], ['cuadernos', 'm2', 'notebooks'], ['mochilas', 'f2', 'backpacks'], ['día', 'm1', 'day', 'An exception: día ends in -a but is masculine. El día, buenos días.'],
];
const ruleWhy = (noun, g) => ({
  m1: `**${noun}** is one and masculine (most -o words).`, f1: `**${noun}** is one and feminine (most -a words).`,
  m2: `**${noun}** is more than one, masculine.`, f2: `**${noun}** is more than one, feminine.`,
})[g];
const DEF_ITEMS = ['libro', 'vasos', 'computadoras', 'cuaderno', 'teléfono', 'marcador', 'mochila', 'sillas', 'lápiz', 'papeles', 'clase', 'escritorio', 'día'];
const INDEF_ITEMS = ['chica', 'maleta', 'personas', 'lápiz', 'chicos', 'papeles', 'libro', 'calculadora', 'cuadernos', 'mochilas'];
const noun = (n) => NOUNS.find((x) => x[0] === n);
const articles = [
  ...DEF_ITEMS.map((n) => {
    const [, g, en, extra] = noun(n);
    return T(`a-def-${n}`, `___ ${n}`, [DEF[g]], `${extra ?? ruleWhy(n, g)} So **${DEF[g]}**.`, `Write "the" in Spanish for "${en}" (${n}).`,
      { hint: 'the: el, la, los or las', lang: 'es', tables: ['articles'] });
  }),
  ...INDEF_ITEMS.map((n) => {
    const [, g, en, extra] = noun(n);
    return T(`a-ind-${n}`, `___ ${n}`, [INDEF[g]], `${extra ?? ruleWhy(n, g)} So **${INDEF[g]}**.`, `Write "a" or "some" in Spanish for "${en}" (${n}).`,
      { hint: 'a / some: un, una, unos or unas', lang: 'es', tables: ['articlesA'] });
  }),
  C('a-c-unos', '**unos** means…', ['some', 'the', 'one', 'a'], '**Un / una** = a; **unos / unas** = some. **El, la, los, las** = the.', 'Pick the English for "unos".', { tables: ['articlesA', 'articles'] }),
];

// ---------- 7. Gustar ----------
const gustar = [
  T('g-tacos', '**I like tacos.**', ['Me gustan los tacos', 'A mí me gustan los tacos'],
    'Tacos are plural, so **gustan**, and Spanish keeps the article: *los* tacos. Never *Yo me gusta*: gustar means "to please", so the tacos do the pleasing.', 'Write "I like tacos" in Spanish.', { tables: ['gustar', 'gustan'] }),
  T('g-pizza', '**You like pizza.** (a friend)', ['Te gusta la pizza', 'A ti te gusta la pizza'], 'You (a friend) = **te**. Pizza is one thing: **gusta**.', 'Write "You like pizza" in Spanish, talking to a friend.', { tables: ['gustar', 'gustan'] }),
  T('g-libros', '**We like the books.**', ['Nos gustan los libros', 'A nosotros nos gustan los libros', 'A nosotras nos gustan los libros'], 'We = **nos**. Books are plural: **gustan**.', 'Write "We like the books" in Spanish.', { tables: ['gustar', 'gustan'] }),
  T('g-manzanas', '**They don\'t like the apples.** (manzanas)', ['No les gustan las manzanas', 'A ellos no les gustan las manzanas', 'A ellas no les gustan las manzanas'],
    'They = **les**. **No** goes before les. Apples are plural: **gustan**.', 'Write "They don\'t like the apples" in Spanish. Apples = manzanas.', { tables: ['gustar', 'gustan'] }),
  T('g-cuadernos', '**He doesn\'t like my notebooks.**', ['No le gustan mis cuadernos', 'A él no le gustan mis cuadernos'],
    'He = **le**. Notebooks are plural: **gustan**. My (more than one) = **mis**.', 'Write "He doesn\'t like my notebooks" in Spanish.', { tables: ['gustar', 'gustan'] }),
  T('g-ciencias', '**I like Science class.**', ['Me gusta la clase de ciencias', 'A mí me gusta la clase de ciencias'], 'One class: **gusta**. I = **me**, with no *yo*.', 'Write "I like Science class" in Spanish.', { tables: ['gustar', 'gustan'] }),
  T('g-bailar', '**She likes to dance.**', ['Le gusta bailar', 'A ella le gusta bailar'], 'She = **le**. An action counts as one thing: **gusta**.', 'Write "She likes to dance" in Spanish.', { tables: ['gustar', 'gustan'] }),
  C('g-c-yo', 'Which is right?', ['Me gusta la pizza.', 'Yo me gusta la pizza.', 'Yo gusto la pizza.', 'Me gustan la pizza.'],
    'Just **me gusta**: *me* already means "to me". *Yo me gusta* says I twice; *yo gusto* means "I am pleasing". Pizza is one thing: gusta, not gustan.', 'Pick the right way to say "I like pizza."', { tables: ['gustar'] }),
  C('g-c-no', 'Which is right?', ['No me gustan las tareas.', 'Me no gustan las tareas.', 'No me gusta las tareas.'],
    '**No** goes before *me*, and tareas are plural: **gustan**.', 'Pick the right way to say "I don\'t like homework assignments."', { tables: ['gustan'] }),
  T('g-blank-les', 'A ellos no ___ gustan las manzanas.', ['les'], 'They = **les**.', 'Fill in the word for "to them": "They don\'t like the apples."', { lang: 'es', tables: ['gustar'] }),
  T('g-blank-gustan', 'Nos ___ los libros.', ['gustan'], 'Books are plural: **gustan**.', 'Fill in "like": "We like the books." Gusta or gustan?', { hint: 'gusta or gustan', lang: 'es', tables: ['gustan'] }),
  T('g-blank-gusta', 'Te ___ la clase de arte.', ['gusta'], 'One class: **gusta**.', 'Fill in "like": "You like art class." Gusta or gustan?', { hint: 'gusta or gustan', lang: 'es', tables: ['gustan'] }),
];

// ---------- 8. -AR verbs ----------
const ENDING = { yo: 'o', tú: 'as', él: 'a', ella: 'a', usted: 'a', nosotros: 'amos', ellos: 'an', ellas: 'an', ustedes: 'an' };
const VERB_EN = {
  comprar: 'to buy', llevar: 'to carry / wear', enseñar: 'to teach', llegar: 'to arrive', conversar: 'to talk', cenar: 'to eat dinner',
  bailar: 'to dance', desayunar: 'to eat breakfast', cantar: 'to sing', terminar: 'to finish', escuchar: 'to listen', desear: 'to want',
  hablar: 'to speak', explicar: 'to explain', caminar: 'to walk', trabajar: 'to work', dibujar: 'to draw', tomar: 'to drink', estudiar: 'to study',
};
const conj = (v, p) => v.slice(0, -2) + ENDING[p];
const conjQ = (p, v) => T(`v-${v}-${p}`, `**${v}**: ${p}`, [conj(v, p), `${p} ${conj(v, p)}`],
  `Drop **-ar**: **${v.slice(0, -2)}-**. ${p} takes **-${ENDING[p]}**: **${conj(v, p)}**.`,
  `Conjugate "${v}" (${VERB_EN[v]}) for "${p}" (${{ yo: 'I', tú: 'you', él: 'he', ella: 'she', usted: 'you, formal', nosotros: 'we', ellos: 'they', ellas: 'they, all girls', ustedes: 'you all' }[p]}).`,
  { hint: VERB_EN[v], lang: 'es', tables: ['endings'] });
const verbs = [
  ...[['yo', 'comprar'], ['ellas', 'llevar'], ['tú', 'enseñar'], ['tú', 'llegar'], ['él', 'conversar'], ['yo', 'cenar'], ['nosotros', 'bailar'],
    ['nosotros', 'desayunar'], ['usted', 'cantar'], ['ustedes', 'terminar'], ['nosotros', 'escuchar'], ['él', 'desear'], ['ellos', 'hablar'], ['ella', 'explicar']]
    .map(([p, v]) => conjQ(p, v)),
  T('v-s-camino', '**I walk to school.**', ['Camino a la escuela', 'Yo camino a la escuela'], 'Yo + caminar → **camino**.', 'Write "I walk to school" in Spanish.', { tables: ['endings'] }),
  T('v-s-baila', '**My friend doesn\'t dance.**', ['Mi amigo no baila', 'Mi amiga no baila'], 'One person → **-a**: baila. **No** goes right before the verb.', 'Write "My friend doesn\'t dance" in Spanish.', { tables: ['endings'] }),
  T('v-s-tomamos', '**My friend and I drink a soda.**', ['Mi amigo y yo tomamos un refresco', 'Mi amiga y yo tomamos un refresco'],
    '"My friend and I" is **we**: tom**amos**, not *tomo*.', 'Write "My friend and I drink a soda" in Spanish. Use tomar. Soda = refresco.', { hint: 'tomar', tables: ['endings'] }),
  T('v-s-trabajamos', 'Mi amigo y yo ___ (trabajar).', ['trabajamos'], '"Mi amigo y yo" = we: **trabajamos**.', 'Fill in "work": "My friend and I work."', { lang: 'es', tables: ['endings'] }),
  C('v-c-ellas', 'Ellas ___ (llevar) mochilas.', ['llevan', 'llevas', 'lleva', 'llevamos'], 'Ellas = they: **-an**. *-as* is for tú.', 'Pick "carry" for "They carry backpacks."', { tables: ['endings'] }),
];

// ---------- 9. Hay ----------
const hay = [
  T('h-papeles', '**There are papers on the desk.**', ['Hay papeles en el escritorio', 'Hay unos papeles en el escritorio', 'Hay papeles sobre el escritorio', 'Hay unos papeles sobre el escritorio'], '**Hay** = there is and there are. On the desk = *en el escritorio*.', 'Write "There are papers on the desk" in Spanish.', { tables: ['hay'] }),
  T('h-sillas', '**How many chairs are there?**', ['¿Cuántas sillas hay?'], 'Sillas is feminine, so **cuántas**. Hay goes at the end.', 'Write "How many chairs are there?" in Spanish.', { tables: ['hay'] }),
  T('h-marcador', '**There is a marker in my backpack.**', ['Hay un marcador en mi mochila'], 'Marcador is masculine: **un** marcador, not *una marcadora*.', 'Write "There is a marker in my backpack" in Spanish.', { tables: ['hay'] }),
  C('h-lapices', 'Hay seis lápices en el salón de clase.', ['There are six pencils in the classroom.', 'There is a pencil in the classroom.', 'I have six pencils in class.'],
    '**Hay** = there are. *Salón de clase* = classroom.', 'Pick the English for this sentence. Lápices = pencils.', { lang: 'es', tables: ['hay'] }),
  C('h-fiesta', 'No hay muchas personas en la fiesta.', ['There aren\'t many people at the party.', 'There are many people at the party.', 'Many people don\'t like the party.'],
    '**No hay** = there aren\'t.', 'Pick the English for this sentence. Fiesta = party.', { lang: 'es', tables: ['hay'] }),
  C('h-libros', '¿Cuántos libros hay?', ['How many books are there?', 'Where are the books?', 'Whose books are these?'], '**¿Cuántos…hay?** = how many are there?', 'Pick the English for this question.', { lang: 'es', tables: ['hay'] }),
  T('h-blank-cuantos', '¿___ cuadernos hay?', ['Cuántos'], 'Cuadernos is masculine: **Cuántos**, with the accent.', 'Fill in "How many": "How many notebooks are there?"', { lang: 'es', tables: ['hay'] }),
  T('h-blank-cuantas', '¿___ mochilas hay?', ['Cuántas'], 'Mochilas is feminine: **Cuántas**, with the accent.', 'Fill in "How many": "How many backpacks are there?"', { lang: 'es', tables: ['hay'] }),
];

// ---------- 10. Classroom expressions ----------
// [Spanish, meaning, when you'd say it]
const EXPR = [
  ['Gracias.', 'Thank you.', 'Someone hands you a pencil.'],
  ['De nada.', 'You\'re welcome.', 'Someone thanks you.'],
  ['Tengo una pregunta.', 'I have a question.', 'You want to ask the teacher something.'],
  ['¿Tienes una pluma?', 'Do you have a pen?', 'You need to borrow a pen from a friend.'],
  ['Con permiso.', 'Excuse me (let me through).', 'You need to get past someone in the aisle.'],
  ['Disculpe, no puedo ver.', 'Excuse me, I can\'t see.', 'Someone is blocking your view of the board.'],
  ['Necesito un lápiz.', 'I need a pencil.', 'You don\'t have a pencil.'],
  ['Ya terminé.', 'I\'m done.', 'You finished your work.'],
  ['Todavía no.', 'Not yet.', 'The teacher asks if you\'re done, and you aren\'t.'],
  ['Yo no entiendo.', 'I don\'t understand.', 'The lesson confused you.'],
  ['Repita eso, por favor.', 'Repeat that, please.', 'You didn\'t catch what the teacher said.'],
  ['Salud.', 'Bless you.', 'Someone sneezes.'],
  ['¿Cómo se dice…?', 'How do you say…?', 'You want a word in Spanish.'],
  ['¿Puedo ir al baño, por favor?', 'May I go to the bathroom, please?', 'You need the restroom.'],
  ['¿Dónde está…?', 'Where is…?', 'You can\'t find something.'],
  ['¿Qué significa…?', 'What does … mean?', 'You don\'t know a word.'],
  ['¿Cómo se escribe?', 'How do you spell it?', 'You don\'t know how to write a word.'],
  ['Espere un momento, por favor.', 'Wait a moment, please.', 'You need a second before answering.'],
  ['¿Qué hago ahora?', 'What do I do now?', 'You don\'t know the next step.'],
  ['No sé.', 'I don\'t know.', 'You don\'t know the answer.'],
  ['¿Cómo se pronuncia?', 'How do you pronounce it?', 'You can read a word but can\'t say it.'],
  ['Lo siento.', 'I\'m sorry.', 'You bumped into someone.'],
  ['¿Puedo hablar en inglés?', 'May I speak in English?', 'You can\'t explain it in Spanish.'],
  ['Más despacio, por favor.', 'Slower, please.', 'The teacher is talking too fast.'],
  ['¿Qué página es?', 'What page is it?', 'You don\'t know where you are in the book.'],
  ['Estoy listo.', 'I\'m ready.', 'The teacher asks "¿Están listos?"', '¿Están listos? = Are you all ready?'],
];
// [Spanish, meaning, when, gloss of Spanish in the situation]
const EXPR_EN = Object.fromEntries(EXPR.map(([es, en]) => [es, en]));
const opts = (i) => [EXPR[i][0], ...pick3(i, EXPR).map((x) => x[0])];
const NOTES = {
  'Salud.': 'Literally "health", but you say it like "bless you" after a sneeze.',
  '¿Cómo se escribe?': '**Escribir** = to write, so it asks how a word is spelled.',
  'Con permiso.': '**Con permiso** asks to get past. **Disculpe** gets attention or says sorry.',
  'Yo no entiendo.': '**No** before the verb makes it negative: *entiendo* = I understand, *no entiendo* = I don\'t.',
};
const pick3 = (i, list) => [3, 8, 13].map((k) => list[(i + k) % list.length]);
const classroom = [
  ...EXPR.map(([es, en, when], i) => C(`e-m-${i}`, `**${es}**`, [en, ...pick3(i, EXPR).map((x) => x[1])], `${NOTES[es] ?? `**${es}** = ${en}`} You'd say it when: ${when.toLowerCase().replace(/\.$/, '')}.`,
    `"${es}" means "${en}"`, { lang: 'es', set: `expr-${i}` })),
  ...EXPR.map(([es, en, when], i) => [es, when, i, en]).filter((_, i) => i % 2 === 1 || [11, 16].includes(_[2])).map(([es, when, i, en]) =>
    C(`e-s-${i}`, `${when} You say…`, opts(i), `${(NOTES[es] ?? `**${es}** = ${en}`).replace(/[^.?!]$/, '$&.')} That's the phrase for this moment.`, gloss(opts(i), EXPR_EN, EXPR[i][3]), { set: `expr-${i}` })),
];

// ---------- 11. Days, months, colors ----------
// Colors teach their own method, not the days-and-months one.
const COLOR_FIX = ['A color describes a thing, so it matches it: **el** → -o (rojo), **la** → -a (roja).', 'Colors ending in -e or a consonant stay the same with el or la: verde, azul, gris.'];
// Too close to count as wrong: "At what time?" is a kind of "When?". q-m picks from four offsets so one can drop.
const CLOSE = { 'At what time?': ['When?'], 'When?': ['At what time?'] };

const calendar = [
  ...[['Monday', 'lunes'], ['Tuesday', 'martes'], ['Wednesday', 'miércoles'], ['Thursday', 'jueves'], ['Friday', 'viernes'], ['Saturday', 'sábado'], ['Sunday', 'domingo']]
    .map(([en, es]) => T(`d-${es}`, `**${en}**`, [es], `${en} = **${es}**. Days are lowercase in Spanish.${es === 'miércoles' ? ' Miércoles has an accent: mi-ÉR-co-les.' : es === 'sábado' ? ' Sábado has an accent.' : ''}`,
      `Write the day ${en} in Spanish.`, { hint: 'Day of the week', tables: ['days'] })),
  T('d-after-lunes', 'The day after **lunes**', ['martes'], 'Lunes (Mon) → **martes** (Tue).', 'Write the day that comes after Monday (lunes), in Spanish.', { tables: ['days'] }),
  T('d-before-domingo', 'The day before **domingo**', ['sábado'], 'Sábado (Sat) → domingo (Sun).', 'Write the day that comes before Sunday (domingo), in Spanish.', { tables: ['days'] }),
  ...[['January', 'enero'], ['February', 'febrero'], ['June', 'junio'], ['July', 'julio'], ['September', 'septiembre', 'setiembre'], ['December', 'diciembre']]
    .map(([en, es, alt]) => T(`mo-${es}`, `**${en}**`, alt ? [es, alt] : [es], `${en} = **${es}**. Months are lowercase in Spanish.${es === 'febrero' ? ' Feb-**r**-ero: two r sounds.' : es === 'junio' ? ' Ju**n**io = June (n), ju**l**io = July (l).' : es === 'julio' ? ' Ju**l**io = July (l), ju**n**io = June (n).' : ''}`,
      `Write the month ${en} in Spanish.`, { hint: 'Month', tables: ['months'] })),
  T('mo-after-abril', 'The month after **abril**', ['mayo'], 'Abril (April) → **mayo** (May).', 'Write the month after April (abril), in Spanish.', { tables: ['months'] }),
  C('d-c-lower', 'Which is written right?', ['Hoy es lunes, 5 de enero.', 'Hoy es Lunes, 5 de Enero.', 'Hoy es lunes, 5 de Enero.'],
    'Spanish days and months are **lowercase**.', 'Pick the right way to write "Today is Monday, January 5."', { tables: ['days'] }),
  ...[['red', 'rojo', 'roja'], ['yellow', 'amarillo', 'amarilla'], ['orange', 'anaranjado', 'naranja', 'anaranjada'], ['purple', 'morado', 'morada'],
    ['pink', 'rosado', 'rosa', 'rosada'], ['brown', 'marrón', 'café'], ['gray', 'gris'], ['white', 'blanco', 'blanca'], ['black', 'negro', 'negra'], ['green', 'verde'], ['blue', 'azul']]
    .map(([en, ...es]) => T(`co-${en}`, `**${en}**`, es, `${en} = **${es[0]}**.${en === 'yellow' ? ' A-ma-ri-llo: four syllables.' : ''}`,
      `Write the color ${en} in Spanish.`, { hint: 'Color', tables: ['colors'], fix: COLOR_FIX })),
  // Colors match the thing: el → -o, la → -a; -e and consonant colors don't change.
  ...[['La manzana es ___.', 'roja', 'rojo', 'The apple is red.', 'La manzana: **la**, so roj**a**.'],
    ['El girasol es ___.', 'amarillo', 'amarilla', 'The sunflower is yellow.', 'El girasol: **el**, so amarill**o**.'],
    ['La nube es ___.', 'blanca', 'blanco', 'The cloud is white.', 'La nube: **la**, so blanc**a**.'],
    ['La rosa es ___.', 'rosada', 'rosado', 'The rose is pink.', 'La rosa: **la**, so rosad**a**.'],
    ['El pájaro es ___.', 'azul', 'azulo', 'The bird is blue.', 'Colors ending in a consonant (azul, gris) stay the same with el or la.'],
    ['La rana es ___.', 'verde', 'verda', 'The frog is green.', 'Colors ending in -e (verde, café) stay the same with el or la.']]
    .map(([prompt, a, b, en, why], i) => C(`co-agree-${i}`, prompt, [a, b], `${why} A color matches the thing it describes.`, `"${en}" ${a} / ${b}: pick the ending that matches.`, { lang: 'es', tables: ['colors'], fix: COLOR_FIX })),
];

// ---------- 12. Greetings and goodbyes ----------
const HG = [['Hola', 'hello'], ['Buenos días', 'hello'], ['Buenas tardes', 'hello'], ['¿Qué tal?', 'hello'], ['Adiós', 'goodbye'], ['Hasta luego', 'goodbye'],
  ['Hasta mañana', 'goodbye'], ['Nos vemos', 'goodbye'], ['Chau', 'goodbye'], ['Cuídate', 'goodbye'],
  ['¿Qué pasa?', 'hello'], ['¿Qué hay de nuevo?', 'hello'], ['Hasta pronto', 'goodbye'], ['Tengo que irme', 'goodbye']];
const MEAN = { Hola: 'Hi', 'Buenos días': 'Good morning', 'Buenas tardes': 'Good afternoon', '¿Qué tal?': 'How\'s it going?', Adiós: 'Goodbye',
  'Hasta luego': 'See you later', 'Hasta mañana': 'See you tomorrow', 'Nos vemos': 'See you', Chau: 'Bye', Cuídate: 'Take care',
  '¿Qué pasa?': 'What\'s up?', '¿Qué hay de nuevo?': 'What\'s new?', 'Hasta pronto': 'See you soon', 'Tengo que irme': 'I have to go' };
const greetings = [
  ...HG.map(([es, kind], i) => C(`gr-${i}`, `**${es}**: hello or goodbye?`, kind === 'hello' ? ['Hello', 'Goodbye'] : ['Goodbye', 'Hello'],
    `**${es}** = ${MEAN[es]}${/[?!]$/.test(MEAN[es]) ? '' : '.'} You say it when you ${kind === 'hello' ? 'arrive' : 'leave'}.`, `"${es}" means "${MEAN[es]}"`, { fixedOrder: true, lang: 'es', tables: ['greet'] })),
  C('gr-m-manana', '**Hasta mañana** means…', ['See you tomorrow', 'Good morning', 'See you later', 'Take care'], '**Mañana** = tomorrow (and *la mañana* = the morning).', 'Pick the English for "Hasta mañana".', { tables: ['greet'] }),
  C('gr-m-tardes', '**Buenas tardes** means…', ['Good afternoon', 'Good night', 'See you later', 'Good morning'], '**Tarde** = afternoon.', 'Pick the English for "Buenas tardes".', { tables: ['greet'] }),
  C('gr-buenos', 'Which is right?', ['Buenos días', 'Buenas días', 'Bueno días'], '**Día** is masculine (an exception), so **buenos** días.', 'Pick the right spelling of "Good morning".'),
  ...[['Más o menos', 'So-so'], ['Mal', 'Bad'], ['No muy bien', 'Not very good'], ['Muy bien, gracias', 'Very good, thanks'], ['El gusto es mío', 'The pleasure is mine'], ['Encantado', 'Nice to meet you']]
    .map(([es, en], i, all) => C(`gr-f-${i}`, `**${es}.**`, [en, ...[1, 2, 3].map((k) => all[(i + k) % all.length][1])], `**${es}** = ${en}.`, `"${es}" means "${en}"`, { lang: 'es', tables: ['greet'] })),
  C('gr-reply', '**¿Cómo estás?** Your answer:', ['Bien, gracias. ¿Y tú?', 'Me llamo Ana.', 'Tengo quince años.', 'Hasta luego.'], '"How are you?" → **Bien, gracias. ¿Y tú?** (Fine, thanks. And you?)', gloss(['¿Cómo estás?', 'Bien, gracias. ¿Y tú?', 'Me llamo Ana.', 'Tengo quince años.', 'Hasta luego.'], { '¿Cómo estás?': 'How are you?', 'Bien, gracias. ¿Y tú?': 'Fine, thanks. And you?', 'Me llamo Ana.': 'My name is Ana.', 'Tengo quince años.': 'I\'m 15.', 'Hasta luego.': 'See you later.' })),
];

// ---------- 13. Question words ----------
const qwords = [
  ...[['¿Quién?', 'Who?'], ['¿Qué?', 'What?'], ['¿Dónde?', 'Where?'], ['¿Cuándo?', 'When?'], ['¿Por qué?', 'Why?'], ['¿Cuál?', 'Which?'], ['¿Cómo?', 'How?'], ['¿Cuántos?', 'How many?'], ['¿A qué hora?', 'At what time?'], ['¿De dónde?', 'From where?']]
    .map(([es, en], i, all) => C(`q-m-${i}`, `**${es}** means…`, [en, ...[1, 3, 5, 7].map((k) => all[(i + k) % all.length][1]).filter((d) => !CLOSE[en]?.includes(d)).slice(0, 3)], `**${es}** = ${en}`,
      `"${es}" means "${en}"`, { tables: ['questions'] })),
  ...[
    ['¿___ te llamas?', 'Cómo', 'What is your name? (How do you call yourself?)', '**Cómo** = how: "How do you call yourself?"'],
    ['¿___ años tienes?', 'Cuántos', 'How old are you? (How many years do you have?)', '**Cuántos** = how many: "How many years do you have?" Años is masculine.'],
    ['¿De ___ eres?', 'dónde', 'Where are you from?', '**Dónde** = where. "De dónde" = from where.'],
    ['¿___ es tu cumpleaños?', 'Cuándo', 'When is your birthday?', '**Cuándo** = when.'],
    ['¿___ es tu clase favorita?', 'Cuál', 'Which is your favorite class?', '**Cuál** = which. The accent is on the a: cu**á**l.'],
    ['¿___ es él?', 'Quién', 'Who is he?', '**Quién** = who.'],
    ['¿___ es esto?', 'Qué', 'What is this?', '**Qué** = what.'],
    ['¿___ estás triste?', 'Por qué', 'Why are you sad?', '**Por qué** (two words, accent) asks why. **Porque** (one word) answers: because.'],
  ].map(([prompt, ans, en, why], i) => T(`q-f-${i}`, prompt, [ans], `${why} Question words carry an accent.`, `Fill in the question word: "${en}"`, { lang: 'es', tables: ['questions'] })),
];

// ---------- 14. Describe someone (the two paragraphs) ----------
const describe = [
  T('dsc-name', '**My name is Ana.**', ['Me llamo Ana', 'Yo me llamo Ana', 'Mi nombre es Ana', 'Soy Ana', 'Yo soy Ana'], '**Me llamo** = I call myself.', 'Write "My name is Ana" in Spanish.'),
  T('dsc-age', '**I am 15 years old.**', ['Tengo quince años', 'Yo tengo quince años', 'Tengo 15 años', 'Yo tengo 15 años'],
    'Age uses **tener** (to have): "I have 15 years." And **años** needs the ñ: *anos* is a different word.', 'Write "I am 15 years old" in Spanish.'),
  T('dsc-from', '**I am from California.**', ['Soy de California', 'Yo soy de California'], 'Where you\'re from uses **ser**: soy de…', 'Write "I am from California" in Spanish.'),
  T('dsc-his-name', '**His name is Ben.**', ['Se llama Ben', 'Él se llama Ben', 'Su nombre es Ben'], 'He calls himself: **se llama**.', 'Write "His name is Ben" in Spanish.'),
  T('dsc-his-age', '**He is 14 years old.**', ['Tiene catorce años', 'Él tiene catorce años', 'Tiene 14 años', 'Él tiene 14 años'], 'He has 14 years: **tiene**.', 'Write "He is 14 years old" in Spanish.'),
  T('dsc-ohio', '**He is from Ohio.**', ['Es de Ohio', 'Él es de Ohio'], 'He → **es** de.', 'Write "He is from Ohio" in Spanish.'),
  T('dsc-likes', '**Ben likes math class.**', ['A Ben le gusta la clase de matemáticas', 'Le gusta la clase de matemáticas', 'A Ben le gusta la clase de mate'],
    'He likes = **le gusta**. "A Ben" names who.', 'Write "Ben likes math class" in Spanish.', { tables: ['gustar'] }),
  T('dsc-not-dance', '**I don\'t dance.**', ['No bailo', 'Yo no bailo'], '**No** before the verb; yo → **bailo**.', 'Write "I don\'t dance" in Spanish.', { tables: ['endings'] }),
  T('dsc-not-sing', '**Ben doesn\'t sing.**', ['Ben no canta'], 'One person → **canta**; no before it.', 'Write "Ben doesn\'t sing" in Spanish.', { tables: ['endings'] }),
  C('dsc-c-age', '**I am 15.**', ['Tengo quince años.', 'Soy quince años.', 'Estoy quince años.'], 'In Spanish you **have** years: tengo quince años.', 'Pick the right way to say "I am 15 years old."'),
  C('dsc-c-dislike', '**Ben doesn\'t like broccoli.**', ['A Ben no le gusta el brócoli.', 'Ben no gusta el brócoli.', 'A Ben le no gusta el brócoli.'],
    'He = **le**; **no** goes before le.', 'Pick the right way to say "Ben doesn\'t like broccoli."', { tables: ['gustar'] }),
];

// Help for the questions above whose Spanish isn't covered by their generator.
const HELP = {
  'p-c-nosotras': '"nosotras" means "we (all girls)"', 'p-c-ustedes': '"ustedes" means "you all"', 'p-c-usted': '"usted" means "you (formal)"',
  'p-c-ellas': '"ellas" means "they (all girls)"',
  'p-c-ellos': 'ellos = they (boys or mixed) · ellas = they (all girls) · nosotras = we (all girls) · ustedes = you all',
  'f-pres-teacher': 'All say "Let me introduce my friend César." te = to you (a friend) · le = to you (formal) · les = to you all',
  'f-pres-friend': 'All say "Let me introduce Elsa." te = to you (a friend) · le = to you (formal) · les = to you all',
  'f-pres-group': 'All say "Let me introduce Elsa." te = to you (a friend) · le = to you (formal) · les = to you all',
  'f-gusto': 'Mucho gusto = Nice to meet you · Igualmente = Likewise · De nada = You\'re welcome · Hasta luego = See you later · Lo siento = I\'m sorry',
  'f-name-formal': '¿Cómo se llama usted? = What is your name? (formal) · ¿Cómo te llamas? = What is your name? (to a friend) · ¿Cómo se llaman? = What are their names?',
  'f-estas': '¿Cómo estás? = How are you? (to a friend) · ¿Cómo está usted? = How are you? (formal) · ¿Cómo están ustedes? = How are you all?',
  's-c-somos': 'somos = we are · son = they are · es = he / she is · soy = I am · estudiantes = students',
  't-noon': 'mediodía = noon',
  'g-manzanas': 'manzanas = apples', 'v-s-tomamos': 'tomar = to drink · refresco = soda',
  't-c-una': 'All try to say "It\'s one o\'clock." es = it is · son = they are · la / las = the (one / more than one)',
  't-c-tarde': 'mañana = morning · tarde = afternoon · noche = night',
  't-c-que': '"¿Qué hora es?" means "What time is it?"', 't-c-media': '"y media" means "half past" (:30)',
  'n-c-15': 'quince = 15 · cinco = 5 · cincuenta = 50 · catorce = 14', 'n-c-60': 'sesenta = 60 · setenta = 70 · seis = 6 · dieciséis = 16',
  'n-c-12': '"doce" means 12', 'a-c-unos': '"unos" means "some"',
  'g-c-yo': 'All try to say "I like pizza." me = to me · yo = I · gusta = pleases · gusto = I please · gustan = please (more than one)',
  'g-c-no': 'All try to say "I don\'t like the homework assignments." no = not · me = to me · gusta / gustan = please(s) · tareas = homework',
  'v-c-ellas': 'Ellas ___ mochilas = They ___ backpacks · llevan = they carry · llevas = you carry · lleva = he / she carries · llevamos = we carry',
  'h-lapices': '"Hay seis lápices en el salón de clase" means "There are six pencils in the classroom."',
  'h-fiesta': '"No hay muchas personas en la fiesta" means "There aren\'t many people at the party."',
  'h-libros': '"¿Cuántos libros hay?" means "How many books are there?"',
  'd-c-lower': 'All say "Today is Monday, January 5." Pick the one with the right capital letters.',
  'gr-m-manana': '"Hasta mañana" means "See you tomorrow"', 'gr-m-tardes': '"Buenas tardes" means "Good afternoon"',
  'gr-buenos': 'All try to say "Good morning." Pick the right spelling.',
  'dsc-c-age': 'tengo = I have · soy = I am · estoy = I am (feeling) · quince años = fifteen years',
  'dsc-c-dislike': 'All try to say "Ben doesn\'t like broccoli." no = not · le = to him · gusta = pleases',
};
// All English on screen: nothing to translate.
const ENGLISH_ONLY = /^(p-(?!c-)|n-\d|g-(tacos|pizza|libros|cuadernos|ciencias|bailar)$|v-s-(camino|baila)$|h-(papeles|sillas|marcador)$|d-(?!after|before|c-)|mo-(?!after)|co-(?!agree)|dsc-(?!c-))/;
for (const q of [pronouns, formal, ser, time, numbers, articles, gustar, verbs, hay, classroom, calendar, greetings, qwords, describe].flat()) {
  if (HELP[q.id]) q.help = HELP[q.id];
  if (ENGLISH_ONLY.test(q.id)) { delete q.help; q.noHelp = true; }
}

// Full-sentence answers get a start: the first word, so he isn't facing a blank.
for (const q of [gustar, verbs, hay, describe].flat()) {
  if (q.type === 'type' && !q.hint && q.answer[0].split(' ').length >= 3) { q.hint = `Starts with: ${q.answer[0].split(' ')[0]}…`; q.starter = true; } // the answer's own first word: needs no Help
}

const course = {
  id: 'spanish-10-final',
  grade: 10,
  subject: 'Spanish',
  title: 'Fall final',
  subtitle: 'Chapters 1–3, from the official study guide',
  help: true, // Help on every question with Spanish on screen
  lang: 'es',
  keys: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  tables: { ...tables, ...guideTables }, // keys checked unique below
  // The Grids page: every grid on one screen, for reference.
  gridsSub: 'el, la, los, las · pronouns · -ar and ser',
  grids: [{ table: 'articles' }, { table: 'articlesA' }, { table: 'personGrid' }, { table: 'pronounGrid' }, tablesNote, { table: 'endings' }, { table: 'ser' }],
  topics: [
    { id: 'pronouns', fix: ["Ask: **who** am I talking about? Me → **yo**. A friend → **tú**. An adult → **usted**.", "Groups: any boy in it → **-os** (nosotros, ellos). Only girls → **-as** (nosotras, ellas). You all → **ustedes**."], title: 'Subject pronouns', lesson: ['Who is doing it.', { table: 'personGrid' }, { table: 'pronounGrid' }, tablesNote], questions: pronouns },
    { id: 'formal', fix: ["**Tú** is for people you'd call by first name: friends, kids, pets. **Usted** is for adults you'd call Mr. or Ms.", "Introducing someone: **te** presento (to a friend), **le** presento (to an adult), **les** presento (to a group)."], title: 'Tú, usted, introductions', lesson: [{ table: 'tuUsted' }, { table: 'presento' }, 'Meeting someone: **Mucho gusto** → **Igualmente**.'], questions: formal },
    { id: 'ser', fix: ["Ser doesn't follow a pattern; learn it like a chant: **soy, eres, es, somos, son**.", "Match the person: I → soy · you → eres · he / she → es · we → somos · they → son."], title: 'The verb ser', lesson: ['Ser is irregular: memorize it.', { table: 'ser' }, 'Use it for who you are and where you\'re from: *Soy de California.*'], questions: ser },
    { id: 'time', fix: ["**Step 1:** one o'clock is **Es la una**; every other hour is **Son las** + number.", "**Step 2:** add minutes with **y**: y cuarto (:15), y media (:30), y diez…", "**Step 3:** end with **de la mañana** (AM), **de la tarde** (afternoon) or **de la noche** (night)."], title: '¿Qué hora es?', lesson: [{ table: 'time' }, 'Past :30, you can count down from the next hour: 4:40 = las cinco **menos veinte**.'], questions: time },
    { id: 'numbers', fix: ["0–15 have their own names. 16–19 = **dieci**+one (dieciséis). 21–29 = **veinti**+one (veintidós).", "31 and up = three words: **treinta y uno**, cuarenta y dos…"], title: 'Numbers 0–100', lesson: [{ table: 'teens' }, { table: 'tens' }, 'From 31 on: the ten, **y**, the one. 73 = setenta y tres.'], questions: numbers },
    { id: 'articles', fix: ["**Step 1:** one or more? An **-s** on the end means more.", "**Step 2:** masculine or feminine? Most **-o** words are masculine, most **-a** words feminine.", "Then pick: **the** = el / la / los / las · **a / some** = un / una / unos / unas."], title: 'el, la, un, una', lesson: ['Match the noun: masculine or feminine, one or more.', { table: 'articles' }, { table: 'articlesA' }, 'Most -o words are masculine, most -a words feminine. Memorize the rest: **el** lápiz, **la** clase, **el** día.'], questions: articles },
    { id: 'gustar', fix: ["Gustar works backwards: \"Me gusta la pizza\" really says \"pizza pleases **me**\".", "**Step 1:** who likes it? me · te · le · nos · les. **Step 2:** one thing or a verb → **gusta**; two or more → **gustan**. **No** goes first: *No me gusta*."], title: 'Gustar', lesson: ['**Gustar** means "to please". The verb matches the thing liked, not the person.', { table: 'gustan' }, { table: 'gustar' }, '**No** goes before me / te / le. Never *yo me gusta*.'], questions: gustar },
    { id: 'verbs', fix: ["**Step 1:** cross off **-ar**: hablar → habl-.", "**Step 2:** add who's doing it: yo **-o** · tú **-as** · él / ella **-a** · nosotros **-amos** · ellos **-an**.", "\"My friend and I\" is **we**, so -amos."], title: '-ar verbs', lesson: ['Drop **-ar**, add the ending for who.', { table: 'endings' }, 'You and a friend = we: **-amos**.'], questions: verbs },
    { id: 'hay', fix: ["**Hay** (say \"eye\") means both *there is* and *there are*. It never changes.", "How many? **¿Cuántos** + boy word **hay?** or **¿Cuántas** + girl word **hay?**"], title: 'Hay', lesson: ['**Hay** = there is and there are. It never changes.', { table: 'hay' }], questions: hay },
    { id: 'classroom', fix: ["Picture the moment in class, then say the phrase you'd need right then.", "Tricky ones: **Salud** = bless you (after a sneeze). **Con permiso** = let me through. **¿Cómo se escribe?** = how is it spelled?"], title: 'Classroom expressions', lesson: ['Know what each one means and when you\'d say it. Two easy to miss: **Salud** = bless you; **¿Cómo se escribe?** = how do you spell it?'], questions: classroom },
    { id: 'calendar', fix: ["Days and months are **lowercase** in Spanish: lunes, enero.", "Say them in order out loud: lunes, martes, miércoles, jueves, viernes, sábado, domingo."], title: 'Days, months, colors', lesson: [{ table: 'days' }, { table: 'months' }, 'Days and months are lowercase.', { table: 'colors' }], questions: calendar },
    { id: 'greetings', fix: ["Arriving: **Hola**, **Buenos días** (morning), **Buenas tardes** (afternoon), **¿Qué tal?**", "Leaving: **Adiós**, **Hasta luego**, **Hasta mañana**, **Nos vemos**, **Chau**."], title: 'Hello and goodbye', lesson: [{ table: 'greet' }], questions: greetings },
    { id: 'questions', fix: ["Every question word has an **accent** and the question starts with **¿**.", "Who **quién** · what **qué** · where **dónde** · when **cuándo** · why **por qué** · which **cuál** · how **cómo** · how many **cuántos**."], title: 'Question words', lesson: [{ table: 'questions' }, 'Every question word has an accent. Questions open with **¿**.'], questions: qwords },
    { id: 'describe', fix: ["Name: **Me llamo** Ana. Age: **Tengo** 15 **años** (you *have* years). From: **Soy de** Ohio.", "About a friend, switch to **he / she**: se llama · tiene · es de · le gusta."], title: 'Describe someone', lesson: ['The paragraphs need: name (**me llamo**), age (**tengo … años**), from (**soy de**), likes (**me gusta**), one thing you do and one you don\'t (**no** + verb).'], questions: describe },
  ],
};

// The guide's order: Chapter 1, Chapter 2, Chapter 3, then the oral exam.
const ORDER = [
  ['Chapter 1', ['pronouns', 'formal', 'greetings', 'alphabet', 'numbers', 'bignumbers', 'calendar', 'date', 'time', 'ser', 'articles', 'supplies', 'hay', 'commands', 'classroom']],
  ['Chapter 2', ['subjects', 'questions', 'gustar', 'verbs']],
  ['Chapter 3', ['family', 'describe']],
  ['Oral exam', ['oral']],
];
const clash = Object.keys(guideTables).filter((k) => k in tables);
if (clash.length) throw new Error(`table names used twice: ${clash}`);
const ALL = { ...Object.fromEntries(course.topics.map((t) => [t.id, t])), ...guideTopics };
const listed = ORDER.flatMap(([, ids]) => ids);
if ([...listed].sort().join() !== Object.keys(ALL).sort().join()) throw new Error(`ORDER must list each topic once: ${listed} vs ${Object.keys(ALL)}`);
// `part` heads a group on the course page.
course.topics = ORDER.flatMap(([part, ids]) => ids.map((id) => ({ ...ALL[id], part })));

export default course;
