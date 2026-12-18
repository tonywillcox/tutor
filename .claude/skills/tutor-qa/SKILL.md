---
name: tutor-qa
description: QA a change in the running site at phone and tablet sizes, in light and dark, and at 200% text. Checks the change meets its goal and reads clearly, and tries wrong answers. Use before opening or approving a pull request.
---

# QA a change

The question: does the site clearly show what the change set out to show? Report what you see; don't fix in the same pass.

1. **Say the goal** in one sentence, and list the screens the change touches.
2. **Run the browser test.** Once: `npx playwright install chromium`. Then `npm test` (builds the courses), `npm run serve` in one shell, and `node tests/e2e.mjs shots` in another. It takes about 5 minutes. Report any failure as printed.
3. **Look at the screenshots** in `shots/`. Check for words split mid-word, text cut off, sideways scrolling, and text you can't read in one theme. A new course only gets 200% text views (`zoom-*`), so step 4 covers its questions.
4. **Take the course** at phone width, in light and dark: on the pull request's preview link (Vercel posts it there), or before you open one, at http://localhost:5173. Answer some right and some wrong. After a wrong answer, does it teach the right step? Does the grade add up? Do Help and the tables show what they should?

**Verdict:** Meets the goal, Partly, or Doesn't, then the findings, each with the screen, the size and theme, and what a student sees. On someone else's pull request, post it as your review.
