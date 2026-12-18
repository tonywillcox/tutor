---
name: tutor-review
description: Review a change to this repo: your own before you open a pull request, or someone else's before you approve it. Checks that every answer is right, that the code works, and that it's as simple as it can be.
---

# Review a change

1. **Get the change.**
   - Yours: commit it, then `git diff origin/main...HEAD`.
   - Someone else's: read the changed `.mjs` files on the pull request first (building runs them as code), then `git fetch`, `gh pr checkout <number>` and `git diff origin/main...HEAD`.

   Say its goal in one sentence.
2. **Answers.** Work every changed question yourself. Is the answer right? Are all accepted spellings listed? Does the `why` teach the step that was missed? No names anywhere.
3. **It works.** Run `npm test` and report the real result. Run `/code-review` for bugs (`/code-review <number>` for a pull request). No error is hidden or swallowed.
4. **It's simple.** Flag code that copies a helper already in `content/lib/` or `site/js/`, options with one user, dead code, and clever code where plain code would do. Show the simpler version for each one.
5. **Fewer words.** Prompts and explanations are short. Count the words the change adds on screen.

**Verdict:** Ship, Ship after fixes, or Rework, then the findings, most serious first, each with its file and line and the fix. On someone else's pull request, post it as your review. Only someone else can approve yours.
