// The rest of the official "Fall Study Guide '26-27" (Spanish 1, December 2026 final), read 2026-12-15 with its
// linked lists: classroom commands (E1/E5), school supplies (E4/E6), subjects, places and class questions (E13),
// the date (E12), numbers 100–1000 (E8), the alphabet (E10), la familia and age (Ch. 3, E15, F12), and the
// 22 oral-exam questions. Help gives the English of the Spanish on screen; all-English questions are noHelp.

import { num, glossPairs as gloss, others, bare, withBare } from './spanish-kit.mjs';

const T = (id, prompt, answer, why, help, more = {}) => ({ id, type: 'type', prompt, answer, why, ...(help ? { help } : { noHelp: true }), ...more });
const C = (id, prompt, options, why, help, more = {}) => ({ id, type: 'choice', prompt, options, answer: [options[0]], why, help, ...more });
export const tables = {
  commands: {
    title: 'Classroom commands',
    cols: ['Spanish', 'English'],
    key: 0,
    rows: [['levántate', 'stand up'], ['siéntate', 'sit down'], ['abre', 'open'], ['cierra', 'close'], ['esconde', 'hide'], ['busca', 'look for'],
      ['escucha', 'listen'], ['mira', 'look'], ['señala', 'point'], ['pasa', 'pass'], ['saca', 'take out'], ['guarda', 'put away']],
  },
  hundreds: {
    title: 'Hundreds',
    cols: ['Number', 'In words'],
    rows: [['100', 'cien (101 = ciento uno)'], ['200', 'doscientos'], ['300', 'trescientos'], ['400', 'cuatrocientos'], ['500', '**quinientos**'],
      ['600', 'seiscientos'], ['700', '**setecientos**'], ['800', 'ochocientos'], ['900', '**novecientos**'], ['1000', 'mil']],
  },
  family: {
    title: 'La familia',
    cols: ['Spanish', 'English'],
    key: 0,
    rows: [], // filled from FAM below
  },
  date: {
    title: 'The date',
    cols: ['Ask', 'Answer'],
    key: -1,
    rows: [['¿Qué día es hoy?', 'Hoy es **lunes**.'], ['¿Cuál es la fecha?', 'Es el **siete** de **diciembre**.'], ['¿Cuándo es tu cumpleaños?', 'Mi cumpleaños es el **nueve** de **mayo**.']],
  },
};

// ---------- Classroom commands (E1, E5) ----------
const CMD = [
  ['levántate', 'stand up', '*Levantar* = to lift: lift yourself up.'],
  ['siéntate', 'sit down', '**S**iéntate, **s**it: both start with an s sound.'],
  ['abre', 'open', '*Abrir* = to open. Think "**ab**re the door."'],
  ['cierra', 'close', '*Cerrar* = to close. Think "**c**ierra, **c**lose."'],
  ['esconde', 'hide', '*Esconder* = to hide. Hide-and-seek is *el escondite*.'],
  ['busca', 'look for', '*Buscar* = to look for, search.'],
  ['escucha', 'listen', '*Escuchar* = to listen.'],
  ['mira', 'look', '*Mirar* = to look at. Like a **mir**ror.'],
  ['señala', 'point', 'A *señal* is a signal: you point to signal.'],
  ['pasa', 'pass', 'Looks like **pass**.'],
  ['saca', 'take out', '*Sacar* = to take out. "Saca el libro" = take out the book.'],
  ['guarda', 'put away', 'Like **guard**: put it away to keep it safe.'],
];
const commands = [
  ...CMD.map(([es, en, why], i) => C(`cm-m-${es}`, `**${es}**`, [en, ...others(CMD, i).map((x) => x[1])], `**${es}** = ${en}. ${why}`,
    gloss([[es, en]]), { lang: 'es', set: `cmd-${es}` })),
  ...CMD.map(([es, en, why]) => T(`cm-t-${es}`, `**${en[0].toUpperCase()}${en.slice(1)}!** (a classroom command)`, [es], `**${en}** = **${es}**. ${why}`, null,
    { set: `cmd-${es}`, tables: ['commands'] })),
  C('cm-saca', 'The teacher says "**Saca el libro.**" You…', ['take out the book', 'put the book away', 'hide the book', 'open the book'],
    '**Saca** = take out. **Guarda** = put away, **esconde** = hide, **abre** = open.', gloss([['Saca el libro', 'take out the book']])),
  C('cm-guarda', 'The teacher says "**Guarda el cuaderno.**" You…', ['put the notebook away', 'take out the notebook', 'open the notebook', 'pass the notebook'],
    '**Guarda** = put away. **Saca** is its opposite: take out.', gloss([['Guarda el cuaderno', 'put the notebook away']])),
];

// ---------- School supplies and the classroom (E4, E6, E13) ----------
// [Spanish forms (first is shown), English]
const SUP = [
  [['la hoja de papel', 'el papel'], 'a sheet of paper', ['una hoja de papel', 'una hoja', 'la hoja']], [['la pluma', 'el bolígrafo'], 'pen'], [['la carpeta'], 'binder'], [['el lápiz'], 'pencil'],
  [['los lápices'], 'pencils'], [['la mochila'], 'backpack'], [['el cuaderno'], 'notebook'], [['el libro'], 'book'], [['el escritorio'], 'desk'],
  [['el diccionario'], 'dictionary'], [['la regla'], 'ruler'], [['el reloj'], 'clock'], [['el sacapuntas'], 'pencil sharpener'], [['el borrador'], 'eraser'],
  [['las tijeras'], 'scissors'], [['la computadora'], 'computer'], [['la pizarra'], 'whiteboard'], [['los marcadores'], 'markers'],
  [['la grapadora', 'la engrapadora'], 'stapler'], [['el clip'], 'paperclip'], [['el mapa'], 'map'], [['el autobús'], 'bus'], [['la ventana'], 'window'],
  [['la puerta'], 'door'], [['la mesa'], 'table'], [['la calculadora'], 'calculator'], [['la papelera'], 'wastebasket'], [['la silla'], 'chair'],
  [['el compañero de clase', 'la compañera de clase'], 'classmate'], [['el hombre'], 'man'], [['la mujer'], 'woman'],
  [['la maestra', 'el maestro', 'la profesora', 'el profesor'], 'teacher'],
];
const SUP_NOTE = {
  'el mapa': 'An exception: ends in -a but is masculine, **el** mapa.', 'el lápiz': 'Plural: los lápices (z becomes c).',
  'la pizarra': 'The board you write on.', 'el reloj': 'A clock or a watch.', 'el sacapuntas': '*Saca* (take out) + *puntas* (points).',
};
tables.supplies = { title: 'School supplies', cols: ['Spanish', 'English'], key: 0, rows: SUP.map(([forms, en]) => [forms.join(' / '), en]) };
const supplies = [
  ...SUP.map(([forms, en, extra = []], i) => T(`su-t-${i}`, `**${en}**`, withBare([...forms, ...extra]), `**${en}** = **${forms[0]}**.${forms.length > 1 ? ` Also: ${forms.slice(1).join(', ')}.` : ''} ${SUP_NOTE[forms[0]] ?? ''}`.trim(),
    null, { hint: /^l(os|as) /.test(forms[0]) ? 'In Spanish, with los or las if you can' : 'In Spanish, with el or la if you can', set: `sup-${i}`, tables: ['supplies'] })),
  ...SUP.map(([forms, en], i) => C(`su-m-${i}`, `**${forms[0]}**`, [en, ...others(SUP, i).map((x) => x[1])], `**${forms[0]}** = ${en}. ${SUP_NOTE[forms[0]] ?? ''}`.trim(),
    gloss([[forms[0], en]]), { lang: 'es', set: `sup-${i}`, tables: ['supplies'] })),
];

// ---------- Subjects, places, class questions (E13) ----------
const SUBJ = [
  ['las ciencias', 'science'], ['la biología', 'biology'], ['la química', 'chemistry'], ['la física', 'physics'], ['las matemáticas', 'math'], ['la historia', 'history'],
  ['la educación física', 'P.E.'], ['el inglés', 'English'], ['el español', 'Spanish'], ['el arte', 'art'], ['la computación', 'computers (the class)'], ['la música', 'music'],
  ['el almuerzo', 'lunch'], ['el examen', 'test / exam'], ['la prueba', 'quiz'], ['el horario', 'schedule'], ['el semestre', 'semester'], ['la tarea', 'homework'],
  ['la biblioteca', 'library'], ['la cafetería', 'cafeteria'], ['la casa', 'house'], ['la escuela', 'school'], ['el laboratorio', 'lab'], ['la universidad', 'university'],
];
const PERIOD = [['primer', '1st'], ['segundo', '2nd'], ['tercer', '3rd'], ['cuarto', '4th'], ['quinto', '5th'], ['sexto', '6th'], ['séptimo', '7th']];
tables.subjects = { title: 'Subjects and places', cols: ['Spanish', 'English'], key: 0, rows: SUBJ };
const subjects = [
  ...SUBJ.map(([es, en], i) => T(`sb-t-${i}`, `**${en}**`, withBare([es]), `**${en}** = **${es}**.`, null, { hint: 'In Spanish', set: `subj-${i}`, tables: ['subjects'] })),
  ...SUBJ.map(([es, en], i) => C(`sb-m-${i}`, `**${es}**`, [en, ...others(SUBJ, i).map((x) => x[1])], `**${es}** = ${en}`.replace(/[^.]$/, '$&.'), gloss([[es, en]]), { lang: 'es', set: `subj-${i}`, tables: ['subjects'] })),
  ...[2, 0, 4, 6].map((k) => C(`sb-p-${k}`, `Tengo la clase de español en ___ periodo. (**${PERIOD[k][1]}**)`, [PERIOD[k][0], ...others(PERIOD, k).map((x) => x[0])],
    `${PERIOD[k][1]} = **${PERIOD[k][0]}**. In order: primer, segundo, tercer, cuarto, quinto, sexto, séptimo.`,
    `"I have Spanish class in ___ period." · ${gloss(PERIOD.map(([es, en]) => [es, en]))}`, { lang: 'es' })),
  C('sb-q-cuando', '¿Cuándo tienes la clase de español?', ['Tengo la clase de español en tercer periodo.', 'Necesito una pluma.', 'Mi maestra de español es la Sra. Ruiz.', 'Me gusta la clase de español.'],
    '"When do you have…?" → **Tengo la clase… en ___ periodo.**', gloss([['¿Cuándo tienes la clase de español?', 'When do you have Spanish class?'], ['Tengo la clase de español en tercer periodo', 'I have Spanish class 3rd period'], ['Necesito una pluma', 'I need a pen'], ['Mi maestra de español es la Sra. Ruiz', 'My Spanish teacher is Mrs. Ruiz'], ['Me gusta la clase de español', 'I like Spanish class']]), { lang: 'es' }),
  C('sb-q-empieza', '¿A qué hora empieza la clase de historia?', ['La clase empieza a las nueve.', 'Son las nueve.', 'La clase es de historia.', 'Empieza el lunes.'],
    '"At what time does it start?" → **empieza a las…** (starts at…). *Son las nueve* only says what time it is now.', gloss([['¿A qué hora empieza…?', 'At what time does … start?'], ['La clase empieza a las nueve', 'Class starts at nine'], ['Son las nueve', 'It is nine o\'clock'], ['La clase es de historia', 'The class is history'], ['Empieza el lunes', 'It starts on Monday']]), { lang: 'es' }),
];

// ---------- The date (E12) ----------
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const date = (() => {
  const DATES = [
    // Fixed-date days only, true every year.
    [11, 11, 'Veterans Day'], [25, 12, 'Christmas'], [1, 1, 'New Year\'s Day'], [14, 2, 'Valentine\'s Day'], [4, 7, 'Independence Day'],
    [31, 10, 'Halloween'], [2, 11, 'Day of the Dead'], [17, 3, 'St. Patrick\'s Day'], [5, 5, 'Cinco de Mayo'], [16, 9, 'Mexican Independence Day'],
  ];
  // The 1st is "el primero" or "el uno": both count.
  const say = (d, m) => [...(d === 1 ? ['primero'] : []), num(d), String(d)].flatMap((w) => [`Es el ${w} de ${MONTHS[m - 1]}`, `El ${w} de ${MONTHS[m - 1]}`]);
  return [
    ...DATES.map(([d, m, what]) => T(`dt-${d}-${m}`, `**${what}: ${MONTHS_EN[m - 1]} ${d}**`, say(d, m),
      `The day comes **first**, then **de** + the month: **${say(d, m)[0]}**. Months are lowercase.`, null,
      { starter: true, hint: 'Starts with: Es el…', tables: ['date'] })),
    T('dt-bday', '**My birthday is May 9.**', ['Mi cumpleaños es el nueve de mayo', 'Mi cumpleaños es el 9 de mayo'],
      '**Mi cumpleaños es el** + day + **de** + month.', null, { starter: true, hint: 'Starts with: Mi cumpleaños…', tables: ['date'] }),
    ...[['después de', 'sábado', 'domingo', 'after Saturday'], ['antes de', 'jueves', 'miércoles', 'before Thursday'], ['después de', 'miércoles', 'jueves', 'after Wednesday'], ['antes de', 'lunes', 'domingo', 'before Monday']]
      .map(([rel, day, ans, en], i) => T(`dt-rel-${i}`, `¿Qué día es ${rel} ${day}?`, [ans, `Es ${ans}`, `el ${ans}`, `Es el ${ans}`],
        `**${rel}** = ${rel === 'antes de' ? 'before' : 'after'}. The week runs lunes, martes, miércoles, jueves, viernes, sábado, domingo.`,
        `"What day is ${en}?" antes de = before · después de = after`, { lang: 'es' })),
  ];
})();

// ---------- Numbers 100–1000 (E8) ----------
const HUND = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
const bignumbers = (() => {
  const say = (n) => (n === 1000 ? 'mil' : n === 2000 ? 'dos mil'
    : [HUND[Math.floor(n / 100)], n % 100 ? num(n % 100) : ''].filter(Boolean).join(' '));
  const why = (n) => (n === 101 ? 'Exactly 100 is **cien**; 101 and up use **ciento**: ciento uno.'
    : n >= 1000 ? '1000 is **mil** (never "un mil"). 2000 = dos mil.'
      : `**${HUND[Math.floor(n / 100)]}**${n % 100 ? ` + ${num(n % 100)}` : ''}. ${[5, 7, 9].includes(Math.floor(n / 100)) ? 'Watch the odd one: 500 quinientos, 700 setecientos, 900 novecientos.' : 'Hundreds are the number + -cientos.'} No "y" after the hundreds.`);
  return [
    ...[101, 200, 300, 500, 700, 900, 1000, 250, 375, 512, 999, 2000].map((n) => T(`bn-${n}`, `Write **${n}** in words.`, [say(n)], why(n), null, { tables: ['hundreds'] })),
    C('bn-c-500', 'Which one is **500**?', ['quinientos', 'cincocientos', 'cincuenta', 'cincocientas'], '500 breaks the pattern: **quinientos**.', gloss([['quinientos', '500'], ['cincuenta', '50']]), { tables: ['hundreds'] }),
    C('bn-c-700', 'Which one is **700**?', ['setecientos', 'sietecientos', 'setenta', 'setecientos y'], '700 drops the i: **setecientos**.', gloss([['setecientos', '700'], ['setenta', '70']]), { tables: ['hundreds'] }),
    C('bn-c-900', 'Which one is **900**?', ['novecientos', 'nuevecientos', 'noventa', 'nuevientos'], '900 is **nove**cientos, like noventa.', gloss([['novecientos', '900'], ['noventa', '90']]), { tables: ['hundreds'] }),
    C('bn-c-plumas', '**200 pens**', ['doscientas plumas', 'doscientos plumas', 'dos cientos plumas'], '200–900 match the noun: *plumas* is feminine, so dos**cientas**.', gloss([['plumas', 'pens'], ['doscientas / doscientos', '200 (feminine / masculine)']]), { tables: ['hundreds'] }),
  ];
})();

// ---------- The alphabet (E10) ----------
const LETTERS = [['J', 'jota'], ['H', 'hache'], ['G', 'ge'], ['Ñ', 'eñe'], ['Q', 'cu'], ['W', 'doble ve'], ['X', 'equis'], ['Y', 'i griega'], ['Z', 'zeta'], ['V', 'uve'], ['R', 'ere']];
tables.alphabet = { title: 'Letter names', cols: ['Letter', 'Name'], key: 1, rows: [['A', 'a'], ['B', 'be'], ['C', 'ce'], ['D', 'de'], ['E', 'e'], ['F', 'efe'],
  ['G', 'ge'], ['H', 'hache'], ['I', 'i'], ['J', 'jota'], ['K', 'ka'], ['L', 'ele'], ['M', 'eme'], ['N', 'ene'], ['Ñ', 'eñe'], ['O', 'o'], ['P', 'pe'], ['Q', 'cu'],
  ['R', 'ere'], ['S', 'ese'], ['T', 'te'], ['U', 'u'], ['V', 've / uve'], ['W', 'doble ve / uve doble'], ['X', 'equis'], ['Y', 'ye / i griega'], ['Z', 'zeta']] };
const alphabet = [
  ...LETTERS.map(([l, name], i) => {
    const opts = [[l, name], ...others(LETTERS, i)];
    return C(`ab-${l}`, `The letter **${l}** is called…`, opts.map((x) => x[1]), `**${l}** = ${name}.`, gloss(opts.map(([a, b]) => [b, `the letter ${a}`])), { lang: 'es', tables: ['alphabet'] });
  }),
  C('ab-h', 'In Spanish, the **h** in *hola* sounds like…', ['nothing: it\'s silent', 'the h in "hat"', 'the ch in "chair"'], 'Spanish **h** is always silent: *hola* sounds like "ola".', gloss([['hola', 'hi']])),
  C('ab-j', 'The **j** in *jabón* sounds like…', ['the h in "hat"', 'the j in "jam"', 'the y in "yes"'], 'Spanish **j** sounds like a strong English **h**: "ha-BONE".', gloss([['jabón', 'soap']])),
  C('ab-ge', 'The **g** in *gemelos* sounds like…', ['the h in "hat"', 'the g in "go"', 'the j in "jam"'], 'Before **e** or **i**, g sounds like English h: "heh-MEH-lohs". Before a, o, u it\'s a hard g.', gloss([['gemelos', 'twins']])),
  C('ab-ce', 'The **c** in *cesta* sounds like…', ['the s in "see"', 'the k in "kite"', 'the ch in "chair"'], 'Before **e** or **i**, c sounds like **s**. Before a, o, u it\'s a k sound.', gloss([['cesta', 'basket']])),
];

// ---------- La familia (Ch. 3: E15, F12) ----------
const FAM = [
  ['el padre', 'father'], ['la madre', 'mother'], ['los padres', 'parents'], ['el hijo', 'son'], ['la hija', 'daughter'], ['los hijos', 'children (sons and daughters)'],
  ['el hermano', 'brother'], ['la hermana', 'sister'], ['los hermanos', 'brothers and sisters'], ['el abuelo', 'grandfather'], ['la abuela', 'grandmother'],
  ['los abuelos', 'grandparents'], ['el tío', 'uncle'], ['la tía', 'aunt'], ['el primo', 'cousin (boy)'], ['la prima', 'cousin (girl)'], ['el sobrino', 'nephew'],
  ['la sobrina', 'niece'], ['el nieto', 'grandson'], ['la nieta', 'granddaughter'], ['el esposo', 'husband'], ['la esposa', 'wife'], ['los parientes', 'relatives'],
  ['el novio', 'boyfriend'], ['la novia', 'girlfriend'],
];
tables.family.rows = FAM;
const FAM_ALT = { 'el padre': ['el papá'], 'la madre': ['la mamá'] };
const famWhy = (es, en) => `**${en}** = **${es}**. ${es.startsWith('los ') ? 'The **los** plural covers a mixed group: los padres = mom and dad, los hermanos = brothers and sisters.' : !/[oa]$/.test(es) ? '' : es.startsWith('la ') ? 'The -a form is for a girl or woman.' : 'The -o form is for a boy or man.'}`.trim();
const RELS = [
  ['Juan is Ana\'s dad.', 'Juan es el padre de Ana', 'Juan es el papá de Ana'], ['Sara is Luis\'s sister.', 'Sara es la hermana de Luis'], ['Pedro is Elena\'s grandfather.', 'Pedro es el abuelo de Elena'],
  ['Ana is Carlos\'s cousin.', 'Ana es la prima de Carlos'], ['Luis and Marta are Ben\'s parents.', 'Luis y Marta son los padres de Ben'],
];
const LOGIC = [
  ['El padre de mi padre es mi…', 'abuelo', 'tío', 'primo', 'hermano', 'Your dad\'s dad is your **abuelo** (grandfather).', 'My father\'s father is my…'],
  ['La hija de mi tía es mi…', 'prima', 'sobrina', 'hermana', 'nieta', 'Your aunt\'s daughter is your **prima** (cousin).', 'My aunt\'s daughter is my…'],
  ['El hijo de mi hermano es mi…', 'sobrino', 'primo', 'nieto', 'tío', 'Your brother\'s son is your **sobrino** (nephew).', 'My brother\'s son is my…'],
  ['El hermano de mi madre es mi…', 'tío', 'abuelo', 'primo', 'padre', 'Your mom\'s brother is your **tío** (uncle).', 'My mother\'s brother is my…'],
  ['La madre de mi madre es mi…', 'abuela', 'tía', 'madre', 'prima', 'Your mom\'s mom is your **abuela** (grandmother).', 'My mother\'s mother is my…'],
];
const family = (() => {
  return [
    ...FAM.map(([es, en], i) => T(`fm-t-${i}`, `**${en}**`, withBare([es, ...(FAM_ALT[es] ?? [])]), famWhy(es, en), null, { hint: 'In Spanish', set: `fam-${i}`, tables: ['family'] })),
    ...FAM.map(([es, en], i) => C(`fm-m-${i}`, `**${es}**`, [en, ...others(FAM, i).map((x) => x[1])], famWhy(es, en), gloss([[es, en]]), { lang: 'es', set: `fam-${i}`, tables: ['family'] })),
    ...RELS.map(([en, es, ...alt], i) => T(`fm-de-${i}`, `**${en}**`, [es, ...alt], 'No apostrophes in Spanish: flip it around with **de**. "Ana\'s dad" = "the dad **of** Ana" = *el padre de Ana*.', null,
      { starter: true, hint: `Starts with: ${es.split(' ').slice(0, 2).join(' ')}…` })),
    ...LOGIC.map(([prompt, a, b, c, d, why, en], i) => C(`fm-l-${i}`, prompt, [a, b, c, d], why, `"${en}" · ${gloss([[a, FAM.find((f) => bare(f[0]) === a)?.[1] ?? a], ...[b, c, d].map((w) => [w, FAM.find((f) => bare(f[0]) === w)?.[1] ?? w])])}`, { lang: 'es', tables: ['family'] })),
    ...[['padrastro', 'stepfather'], ['hermanastra', 'stepsister'], ['medio hermano', 'half brother'], ['gemelos', 'twins']].map(([es, en], i, all) =>
      C(`fm-x-${i}`, `**${es}**`, [en, ...all.filter((x) => x[0] !== es).map((x) => x[1])], `**${es}** = ${en}. ${es.includes('astr') ? '**-astro / -astra** = step-.' : ''}`.trim(), gloss([[es, en]]), { lang: 'es' })),
    T('fm-age', '**She is 12 years old.**', ['Ella tiene doce años', 'Tiene doce años', 'Ella tiene 12 años', 'Tiene 12 años'], 'Age uses **tener**: she *has* 12 years, **tiene doce años**.', null, { starter: true, hint: 'Starts with: Ella…' }),
    T('fm-age-q', '**How old is your brother?**', ['¿Cuántos años tiene tu hermano?', '¿Cuántos años tiene su hermano?'], '**¿Cuántos años tiene…?** For "you" it\'s *tienes*; for anyone else, *tiene*.', null, { starter: true, hint: 'Starts with: ¿Cuántos…' }),
    C('fm-mixed', 'My brother and my sister are my…', ['hermanos', 'hermanas', 'hermano', 'primos'], 'A mixed group takes the **-os** plural: **hermanos**.', gloss([['hermanos', 'brothers and sisters'], ['hermanas', 'sisters only'], ['hermano', 'brother'], ['primos', 'cousins']])),
  ];
})();

// ---------- Oral exam: the 22 questions ----------
// [question, English, good answer, trap answer, why]
const ORAL = [
  ['¿Cómo te llamas?', 'What is your name?', 'Me llamo Ana.', 'Se llama Ana.', 'About you: **Me llamo**. *Se llama* is his or her name.'],
  ['¿Cómo se llama él?', 'What is his name?', 'Él se llama Ben.', 'Me llamo Ben.', 'About him: **se llama**. *Me llamo* would be your own name.'],
  ['¿Cómo estás?', 'How are you?', 'Estoy bien, gracias.', 'Soy bien, gracias.', 'How you feel uses **estar**: *estoy bien*, never *soy bien*.'],
  ['¿Cómo está usted?', 'How are you? (formal)', 'Muy bien, gracias. ¿Y usted?', 'Muy bien, gracias. ¿Y tú?', 'They used **usted**, so ask back with **¿Y usted?**'],
  ['¿Cuándo es tu cumpleaños?', 'When is your birthday?', 'Mi cumpleaños es el nueve de mayo.', 'Tengo quince años.', 'When → a date: **Mi cumpleaños es el** + day + **de** + month.'],
  ['¿Cuántos años tienes?', 'How old are you?', 'Tengo quince años.', 'Soy quince años.', 'Age uses **tener**: tengo quince años.'],
  ['¿De dónde eres tú?', 'Where are you from?', 'Soy de California.', 'Es de California.', 'About you: **Soy de**. *Es de* is about someone else.'],
  ['¿De dónde es ella?', 'Where is she from?', 'Ella es de México.', 'Soy de México.', 'About her: **Ella es de**.'],
  ['¿Qué día es hoy?', 'What day is today?', 'Hoy es lunes.', 'Es el quince de diciembre.', 'The **day** of the week: Hoy es lunes. The date answers *¿Cuál es la fecha?*'],
  ['¿Cuál es la fecha?', 'What is the date?', 'Es el quince de diciembre.', 'Hoy es lunes.', 'The **date**: Es el + day + de + month.'],
  ['¿Qué hora es?', 'What time is it?', 'Son las dos y media.', 'Es las dos y media.', 'Only one o\'clock takes *es*: **Son las** dos.'],
  ['¿Estudias mucho en la casa?', 'Do you study a lot at home?', 'Sí, estudio mucho en la casa.', 'Sí, estudias mucho en la casa.', 'They asked about **you** (estudi**as**), so answer with **yo**: estudi**o**.'],
  ['¿Caminas a la escuela?', 'Do you walk to school?', 'No, no camino a la escuela.', 'No, no caminas a la escuela.', 'Answer as **yo**: camin**o**. For no, say *no* twice: No, no camino.'],
  ['¿Hablas mucho por teléfono?', 'Do you talk on the phone a lot?', 'Sí, hablo mucho por teléfono.', 'Sí, hablas mucho por teléfono.', 'Answer as **yo**: habl**o**.'],
  ['¿Escuchas música pop?', 'Do you listen to pop music?', 'Sí, escucho música pop.', 'Sí, escuchas música pop.', 'Answer as **yo**: escuch**o**.'],
  ['¿Qué materia te gusta?', 'Which subject do you like?', 'Me gusta la clase de arte.', 'Me gustan la clase de arte.', 'One class → **gusta**.'],
  ['¿Quién es tu maestro de matemáticas?', 'Who is your math teacher?', 'Mi maestro de matemáticas es el Sr. López.', 'Mi maestro de matemáticas es de México.', '**Quién** = who: answer with a person.'],
  ['¿Qué hay en tu escritorio?', 'What is on your desk?', 'Hay un libro y dos lápices.', 'Necesito un libro y dos lápices.', '**¿Qué hay…?** → **Hay…** (there is / there are).'],
  ['¿A qué hora termina la clase de español?', 'What time does Spanish class end?', 'La clase termina a las diez.', 'La clase termina el lunes.', '**¿A qué hora?** wants a time: *a las diez*.'],
  ['¿Qué necesitas para la clase de inglés?', 'What do you need for English class?', 'Necesito un cuaderno y una pluma.', 'Hay un cuaderno y una pluma.', '**¿Qué necesitas?** → **Necesito…**'],
  ['¿Cuántos lápices hay en tu escritorio?', 'How many pencils are on your desk?', 'Hay tres lápices.', 'Hay tres lápiz.', 'More than one: **lápices** (z → c + es).'],
  ['¿Tienes hermanos?', 'Do you have brothers or sisters?', 'Sí, tengo una hermana.', 'Sí, tienes una hermana.', 'About you: **tengo**.'],
];
tables.oral = { title: 'The 22 oral questions', cols: ['Question', 'English'], key: 0, rows: ORAL.map(([q, en]) => [q, en]) };
const oral = [
  ...ORAL.map(([q, en, good, trap, why], i) => C(`or-a-${i}`, q, [good, trap, ...others(ORAL, i, 4).map((x) => x[2]).filter((x) => x.split(' ')[0] !== good.split(' ')[0]).slice(0, 2)], why,
    `"${q}" means "${en}"`, { lang: 'es', set: `oral-${i}` })),
  ...ORAL.map(([q, en], i) => C(`or-m-${i}`, q, [en, ...others(ORAL, i).map((x) => x[1])], `**${q}** = ${en}`, `"${q}" means "${en}"`, { lang: 'es', set: `oral-${i}` })),
];

// The new topics, in the guide's order within each chapter.
export const topics = {
    commands: { id: 'commands', title: 'Classroom commands', fix: ['Each command tells you to **do** something. Picture the teacher saying it and you doing it.', 'Pairs help: **saca** (take out) ↔ **guarda** (put away) · **abre** (open) ↔ **cierra** (close) · **levántate** (stand up) ↔ **siéntate** (sit down).'], lesson: [{ table: 'commands' }], questions: commands },
    supplies: { id: 'supplies', title: 'School supplies', fix: ['Learn each word **with** its el or la: the article tells you masculine or feminine.', 'Exceptions to remember: **el** mapa, **el** lápiz (los lápices).'], lesson: ['Learn each word with its **el** or **la**.', { table: 'supplies' }], questions: supplies },
    subjects: { id: 'subjects', title: 'Subjects and places', fix: ['Most subjects look like English: biología, historia, música. Tricky: **química** = chemistry, **computación** = computers, **la prueba** = quiz, **la tarea** = homework.', 'Answer with the question\'s own verb: ¿Necesitas? → **Necesito**. ¿Cuándo tienes? → **Tengo**. ¿A qué hora empieza? → **empieza a las…**'], lesson: [{ table: 'subjects' }, 'Answer a class question with its own verb: *¿Qué necesitas?* → **Necesito…**'], questions: subjects },
    date: { id: 'date', title: 'The date', fix: ['**Day first**, then **de**, then the month: Es el **siete de diciembre**.', '**¿Qué día es hoy?** = which weekday. **¿Cuál es la fecha?** = the date.'], lesson: [{ table: 'date' }, 'antes de = before · después de = after'], questions: date },
    bignumbers: { id: 'bignumbers', title: 'Numbers 100–1000', fix: ['Hundreds = number + **-cientos**: doscientos, trescientos…', 'Three break the pattern: **quinientos** (500), **setecientos** (700), **novecientos** (900). Exactly 100 is **cien**; 1000 is **mil**.'], lesson: [{ table: 'hundreds' }], questions: bignumbers },
    alphabet: { id: 'alphabet', title: 'The alphabet', fix: ['Most letter names sound like English with an "ay" or "eh". Learn the odd ones: **jota** (J), **hache** (H), **eñe** (Ñ), **i griega** (Y), **doble ve** (W).', 'Sounds: **h** is silent; **j** and **g** before e/i sound like English h.'], lesson: [{ table: 'alphabet' }, 'H is silent. J sounds like English h. Ñ is "ny".'], questions: alphabet },
    family: { id: 'family', title: 'La familia', fix: ['**-o** for a boy or man, **-a** for a girl or woman, **-os** for a group (even a mixed one).', 'No apostrophes: "Ana\'s dad" = **el padre de Ana**. Age uses tener: **tiene** doce años.'], lesson: [{ table: 'family' }, 'A group: **los** + -os (los padres, los primos).', 'No apostrophes: **el padre de Ana** = Ana\'s dad.'], questions: family },
    oral: { id: 'oral', title: 'Oral exam questions', fix: ['Listen for **who** the question is about. Asked about you (tú) → answer with **yo**: ¿Estudias? → **Estudio**.', 'Reuse the question\'s own words: ¿Cómo te llamas? → **Me llamo**…'], lesson: ['The teacher asks 5 of these 22. Answer about yourself with **yo**.', { table: 'oral' }], questions: oral },
};
