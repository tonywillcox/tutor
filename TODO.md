# To do

Anyone: pick an item under Layout and open a pull request that ticks it.

## Owner (settings only the owner can change)

- [ ] **Let anyone open preview links** (Vercel → Settings → Deployment Protection). They need a Vercel sign-in now.
- [ ] **Block pushes that expose an email** (GitHub → Settings → Emails).

## Layout at 200% zoom

To see these: zoom a phone browser to 200%, or run `node tests/e2e.mjs` (it checks a 157px-wide window).

- [ ] Plain tables split long words mid-word: "granddaughter" (Spanish 10 final, family) and "matemáticas" (subjects).
- [ ] An ending like "-as" breaks after its hyphen.
- [ ] Spanish 10 final, Grids page: columns don't line up from grid to grid on desktop.
- [ ] Spanish 10 final, pronouns lesson: the heading splits mid-word.
- [ ] Geometry 10, Pythagorean topic: "Pythagorean theorem" and "hypotenuse" split mid-word.

## Done

- [x] Connect Vercel to this repo, so merges go live and pull requests get previews.
