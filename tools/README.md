# Studio QA tools

Seven checks that catch what a review by eye would, plus the evidence to prove it. Each one takes a
**live URL or a built folder** (`dist/`, `public/`). A folder is served on a local port automatically,
so you never test against the live site and never inflate its analytics.

Needs Node 20+ and Playwright. The tools look for Playwright in `$WS_PLAYWRIGHT`, the current
project's `node_modules`, then a global install. To set it up: `npm i -D playwright && npx playwright install chromium` in the project.

On Git Bash, pass Windows-style paths (`D:/site/dist`, not `/d/site/dist`) and prefix with
`MSYS_NO_PATHCONV=1` so URL paths like `/about/` aren't rewritten.

| Tool | What it answers | Typical run |
|---|---|---|
| `gate.mjs` | Is it ready to show? Runs the four checks below and writes `GATE.md` | `node gate.mjs dist` · `--full` adds all sizes and the motion walk |
| `matrix.mjs` | Does every page hold at every size, including short laptop windows (1440×626)? | `node matrix.mjs dist --quick` · full matrix = 17 sizes |
| `phone-audit.mjs` | Is the phone version first-class? | `node phone-audit.mjs dist` |
| `ai-tells.mjs` | Does anything look template-built or machine-made? | `node ai-tells.mjs dist --max 25` |
| `voice-lint.mjs` | Does the copy read like a person wrote it? (no browser, fast) | `node voice-lint.mjs dist -v` or on a `.md` draft |
| `walk.mjs` | What does the motion actually look like, how smooth is it, does anything stall? | `node walk.mjs dist --page / --video` |
| `lib/sheet.mjs` | Contact sheet of any folder of screenshots | `node lib/sheet.mjs qa/frames` |
| `lib/serve.mjs` | Serve a built folder | `node lib/serve.mjs dist 4400` |

Reports go to `./qa/<tool>-<time>/` unless `--out` is given: a `.md` summary, the `.json` data,
screenshots, and `_sheet-*.png` contact sheets.

## What each check catches

**matrix.mjs** checks each page at each size, on every screen of the page:
- sideways scroll
- elements running off the screen edge with nothing clipping them
- text under 11.5px (fail) or under 13px (warning)
- text overlapping other text, ignoring words inside one heading, fixed bars, and cards covered by the card above
- first-screen content under a fixed header
- H1 missing from the first screen (it waits for entrance animations first)
- text cut by its own box
- images shown larger than their pixels allow
- console errors

**phone-audit.mjs** runs at 360×640, 375×667, 390×844 and 430×932 and checks:
- sideways scroll
- tap targets under 44px (links inside running text are exempt)
- text under 11.5px
- **sideways swipe rows**: people skip them, so pin and stack the cards instead
- two live 3D canvases on screen at once
- content stuck under a fixed bar at the end of the page
- upscaled images

**ai-tells.mjs** scores the site out of 100 and lists every finding with its ID from
`skills/human-made/references/tells-catalogue.md`:
- **V (design):** default-sans-only type, trend italic serif accents, purple gradients, gradient text, framework default colours, glass cards, glow blobs, emoji icons, icon-title-line card grids, a pill badge over the headline, the centred hero stack, stock icon sets, one radius everywhere, framework shadows
- **C (copy):** machine words, em dashes, "not just X but Y", template openers, unsourced stats, placeholder names, exclamation marks, even sentence rhythm
- **K (code):** builder generator tags, tell-tale comments, starter leftovers, trend class names

Ship at 90+, with each remaining finding justified by the brand.

**voice-lint.mjs** counts copy tells per 1000 words, em dashes, "X, not Y" pairs and the spread of
sentence lengths. It exits 1 when a page is over `--max-per1000` (default 4), so it can block a build.

**walk.mjs** scrolls like a visitor: a mouse wheel in a real window placed off screen (so it never
catches your own scrolling), on the real graphics chip. It reports:
- frames every half screen
- frame rate per stretch (the first stretch includes start-up, so it's excluded)
- near-empty screens
- videos that show but don't advance
- **text blocks that were on screen but never became visible** (a reveal that never fired, or a class the framework wiped)
- megabytes downloaded

Options:
- `--reduced` emulates Windows "Animation effects: off"; the site must stay calm, not go dead
- `--lowmem --video` catches missing tiles that screenshots hide
- `--motion full` adds `?motion=full`

## Self-test

`node test/self-test.mjs` runs every tool against `test/bad-site/`, a page with 27 planted problems,
and checks each one is caught. Run it after editing any tool. Then run the tool on a finished site
(any finished `dist`) to check it doesn't cry wolf.

## Results are evidence, not the verdict

Passing scripts have missed real problems before: a collapsed footer, a wrong cover from look-alike file
names, alignment that was off. Every run ends with looking at the contact sheets at full size.
