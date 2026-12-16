// Copy this file to content/courses/<id>.mjs (the id is the file name: grade, subject, unit),
// change the id below to match, and replace the sample questions. The build checks this file too.
const course = {
  id: 'template',
  grade: 7, // 3 to 12
  subject: 'Science', // spelled like any other course in the same grade
  title: 'Cells', // the unit or test
  subtitle: 'From the class study guide',
  topics: [
    {
      id: 'parts', // short, unique in this course
      title: 'Parts of a cell',
      lesson: ['One or two short lines to read before the quiz.'],
      fix: ['How to work it out, step by step. Shown on every miss in this topic.'],
      questions: [
        // Typed answer: list every spelling that should count. Case and end punctuation don't matter.
        { id: 'p-nucleus', type: 'type', prompt: 'Which part holds the DNA?', answer: ['nucleus', 'the nucleus'],
          why: 'The **nucleus** is the control center: it holds the DNA.' },
        // Choice: `answer` names the right option; the app shuffles the options.
        { id: 'p-wall', type: 'choice', prompt: 'Which cells have a cell wall?', options: ['plant cells', 'animal cells', 'both'],
          answer: ['plant cells'], why: 'Plant cells have a stiff **cell wall**; animal cells only have a membrane.' },
        // Number: digits only, no units.
        { id: 'p-count', type: 'number', prompt: 'How many cells does a bacterium have?', answer: ['1'],
          why: 'Bacteria are **single-celled**.' },
      ],
    },
  ],
};

export default course;
