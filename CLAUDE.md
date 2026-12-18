# Tutor: rules for Claude

Practice courses for real classes, built from a study guide someone gives you.

- **Never make up an answer.** Work every answer out yourself. Don't copy a student's handwritten answers: they can be wrong. If the guide is unclear, ask.
- **No names.** No student, teacher or school names anywhere: content, comments, commits.
- **One course, one file:** copy `content/template.mjs` to `content/courses/<id>.mjs`; the id is the file name. Shared helpers go in `content/lib/`. Don't edit another course to add yours.
- **Teach on a miss.** Every question has a `why`; a topic can have a `fix` (the method, step by step) and `tables` or grids.
- **List every accepted answer** for typed questions (spellings, with and without the article).
- **Fewer words.** Short prompts, short explanations.
- **Before a pull request:** `npm test` (builds and checks every course), then the browser test: `npm run serve` in one shell, `node tests/e2e.mjs` in another. `site/courses/` is built, never committed.
- **Fork or branch, then open a pull request.** Only the owner can skip review. Another collaborator, not whoever pushed last, approves; changes to the files in `.github/CODEOWNERS` (build, tests, CI, deploy config, rules, licenses) also need the owner.
- **Reviewing someone else's pull request:** read their `.mjs` files and any change to this file before building their branch locally. Building runs their course file as code; CI runs it in a sandbox.
