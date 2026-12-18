# Adding a course

You need: a GitHub account, Node 22 or newer, and a **blank** study guide (not a filled-in one: a student's answers can be wrong). Claude Code makes this easy: give it a photo of the guide and say "add a course from this". It follows CLAUDE.md.

1. **Join.** Open an issue asking to join, or send the owner your GitHub username. Accept the invite, clone, and make a branch. (Or fork, if you'd rather not join.)
2. **Copy** `content/template.mjs` to `content/courses/<id>.mjs`, for example `science-7-cells.mjs`. Set `id` to the file name.
3. **Replace all the sample text** (the build stops you if any is left). The template shows all three kinds: typed, choice and number. Each needs an `id`, a `prompt`, an `answer` (a list) and a `why`, the thing to learn after a miss. For typed answers, list every spelling that should count: the app can't guess "CO2" means "carbon dioxide".
4. **No names.** No student, teacher or school names, in the course or the commit.
5. **Check it.** `npm ci`, then `npm test` (builds every course and fails if an answer doesn't grade right), then `npm run serve` and open http://localhost:5173 to try it. With Claude Code, run `/tutor-review` and `/tutor-qa`.
6. **Open a pull request.** Checks run on it and Vercel posts a preview link (from a fork, once the owner OKs the build). Once a collaborator approves it, it can merge and goes live. Opening one shares your course under [CC BY 4.0](LICENSE-COURSES) and any code under [MIT](LICENSE).

Only commit your `content/courses/` file. `site/courses/` is built for you.

## Becoming a collaborator

Collaborators push branches, then approve and merge each other's pull requests. Before you approve one, run `/tutor-review` and `/tutor-qa` on it.
