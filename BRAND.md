# Tutor brand

status: defined
decided by: Tony, 2026-11-18 ("brand is 'education' focused"; picked **Focus** from the
brand board, https://claude.ai/artifact/K4yLfwWn4utjdyjVBMunQE)

## Thesis

Studying should feel like sitting beside a calm, sharp tutor who shows you *why*,
in a product as clean as the best tech you own.

Three words: calm · clear · confident

## Color

| Role | Light | Dark | Use |
|---|---|---|---|
| Page | #f2f3f7 | #15161a | behind cards |
| Card | #ffffff | #202228 | every section |
| Control fill | #eef0f5 | #2c2f37 | inputs, chips, table stripes |
| Text 1 | #13151b | #f1f2f6 | titles, questions, values |
| Text 2 | #5d6170 | #b0b4c1 | labels, status lines |
| Text 3 | #8a8e9b | #5c5f6a | placeholders and disabled only |
| Accent | #3b5bdb | #3b5bdb | primary button fill, selection |
| Accent text | #2f4ac0 | #91a7ff | accent used as text (answers in tables) |
| Highlighter | #fff0a3 | #3d3614 | the "why" box only |
| Highlighter text | #13151b | #fff3bf | text on the highlighter |
| Good | #15803d | #4ade80 | correct, test ready |
| Warning | #b45309 | #fbbf24 | getting there |
| Bad | #b91c1c | #f87171 | wrong, needs work (text) |
| Bad fill | #b91c1c | #dc2626 | destructive button fill, white label (6.5:1 / 4.8:1) |

Contrast (measured 2026-11-18): every text pairing passes 4.5:1. Text 2 on the dark
card is 7.7:1. White on the accent is 5.7:1. Text 3 is never used for content.

## Type

- Family: **Lexend** (Google Fonts; built for reading proficiency), falling back to
  `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`
- Weights: Regular 400, Semibold 600, Bold 700 for titles and heroes
- Numbers: tabular figures
- Sizes: `app-design` hierarchy (34 / 20 / 17 / 15 / 13, hero 48–64). Questions 22–24.

## Shape

| Element | Radius |
|---|---|
| Card, grouped list | 24 |
| Sheet, modal | 32 |
| Highlighter box | 14 |
| Input | 12 |
| Thumbnail, icon tile | 8 |
| Button, chip, segment, toggle | capsule |

## Elevation

- Depth comes from layers (page → card → control fill), never borders.
- No shadow on cards. A selected segment gets `0 1px 4px rgba(0,0,0,0.12)`; a
  floating bar or sheet gets `0 8px 32px rgba(0,0,0,0.16)`.

## Buttons and actions

| Kind | Look | Use |
|---|---|---|
| Primary | Accent fill, white Semibold label, capsule, 50 tall | Check answer, Next question |
| Secondary | Control fill, Text 1 label, capsule, 44 tall | Review mistakes, Pick a topic |
| Text | No fill, Semibold label | Skip, Start over |
| Destructive | Bad-color text; a fill only in a confirm sheet | Reset progress |

- Labels start with a verb ("Check answer"), never "Submit" or "OK".
- Feedback shows in place, right under the answer. Reset progress asks to confirm.
- Enter submits and advances, so a student never reaches for the mouse.

## Icons

Lucide. Line icons, 2 stroke, 20–24 px. No emoji.

## Imagery

None needed. No stock photos. Tables and type carry the page.

## Motion

- Quick and smooth, no bounce. 250 ms, `cubic-bezier(0.2, 0, 0, 1)`.
- A correct answer may get one brief good-color pulse; nothing else animates.
- Respect reduce-motion.
