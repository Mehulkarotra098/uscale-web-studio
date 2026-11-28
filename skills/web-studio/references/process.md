# The process, phase by phase

Each phase ends in a file in the repo's `docs/`. Templates: `templates/docs/` in this plugin.
Commit after each phase, deploy a preview, update `STATUS.md`.

## Phase 0: Study "religiously" → `docs/study.md`

Read everything before deciding anything.

- **The live site, page by page.** Capture each page at 1440 and 390 by really scrolling it
  (`tools/walk.mjs <url> --page /x/`). List every URL, title, meta description and H1. All of them are kept.
- **Everything the client sent:** zips, PDF profiles, WhatsApp exports (read the chat: decisions and
  facts hide there), voice notes (transcribe), image folders, visiting cards (a QR can hold a real UPI ID).
- **Their voice.** Copy the five most characteristic sentences from their own site. That's the
  register: formal and reverent (heritage décor), plain and proud (architecture), playful Hinglish (a creator).
  Never casual lines or Hinglish unless the brand already talks that way. Keep their quirky lines.
- **Psychological read** of the owner and of visitors. A visitor table:

  | Visitor | What they want | What stops them | What the site gives them |
  |---|---|---|---|

- **Facts register.** Every number, name, date, award and claim, with its source. Unconfirmed
  facts are marked `confirmed: false` and never reach production.
- **Culture check.** Religion, region and politics around the brand. Which symbols read wrong?

When the owner pastes a task list from another client, it is a template for the **depth** of
research, not a list to copy. Adapt each item; for example, no city pages for an India-level brand.

## Phase 1: Research, then invent → `docs/research.md`

- About 200 top references for the niche (Dribbble, Awwwards, Behance) plus 8–10 real leading
  firms. Measure colours by script, and review by eye.
- **Take patterns, never layouts.** Take craft from the showcase sites and trust structure from the
  real firms: restraint, real names, evidence.
- Find **the gap this client can own**: something competitors don't show (drawn
  form-evolution sequences; the before/after upcycling; the 33 → 6 name chain).
- Research images stay in a local folder, never in the site.
- When the owner sends a reference, write down what *our* visitor needs first, design from that,
  and then say which idea came from the reference.

## Phase 2: Concept, palette, type → `docs/DESIGN-SYSTEM.md`

- **One concept line** that every motion, graphic and line of copy serves.
- **2–3 palettes rendered on the client's real photos** as a local PNG board. Pick one, or let the
  owner pick unless he said "improvise".
- Type, grid, spacing, ratios and the signature shape become tokens. See [design-system.md](design-system.md).
- **Logo:** if it's a fuzzy raster, redraw it as clean SVG (dark and light). Full name always.
  Check the mark against the culture list before showing it. Show logo routes as a board of 2–3
  options with a recommendation; once locked, never reintroduce rejected elements.

## Phase 3: Plan → `ROADMAP.md`, `MOTION.md`, `blueprints/*.md`, `CHECKLIST.md`, `STATUS.md`

- **MOTION.md**: the M-series (moves) and G-series (graphics), named once and used everywhere.
- **A blueprint per page, section by section** (template in `templates/docs/blueprint.md`):
  surface, subject (composition type or graphic ID), content in the client's words, the three beats,
  the phone version, and stats → pictures.
- **Length targets:** home ≤ 16 screens on a phone; no pinned scene longer than 1.5 screens on
  desktop or 1 on a phone.
- For a hard redesign, do an **independent critique pass** on the plan (score phone and desktop out
  of 10, fix, repeat) before building. One portfolio rebuild took five rounds to reach 7.6/7.7.
- **Checklist:** copy [qa-checklist.md](qa-checklist.md) into the repo.

## Phase 4: Build, phone first

1. **Foundation:** tokens, self-hosted fonts, global styles, grid. (`kit/tokens.css` is a start.)
2. **Shared modules:**
   - `lib/motion`: the M-series, one `gsap.matchMedia()` tree (`kit/motion.js` is a start)
   - `lib/gl`: one renderer, quality tiers, pause off screen
   - `lib/three`: the scene kit
   - globals: header, phone menu, footer, buttons, forms, cursor, entrance, action bar
3. **Each graphic** as a standalone component with a poster and fallback, on its own `/dev/` page
   that is excluded from the build output and the sitemap.
4. **Pages:** home → main templates → the rest → legal and 404. Each section at 390px first, then 1440.
5. **OG images** for every page: 1200×630, real logo, key subject in the middle square (WhatsApp crops to it).
6. **QA** (Phase 5).

Stack and performance rules: [motion-3d-video.md](motion-3d-video.md).

Engineering habits that saved rounds:
- `git fetch` before starting; another session may have pushed.
- Keep one version only, the latest. Push everything to git.
- On Windows, scripts can flip LF/CRLF. Check `git diff --stat` before committing, and write files
  with explicit newlines.
- Never run a dev server from inside the build output folder (it locks it).
- Write long scripts to files instead of inline heredocs (escapes like `\x00` become real bytes).
- Preview and production can share one database: never submit test bookings or enquiries on the
  preview. Test flows locally.
- Migrations are additive only when environments share a database.

## Phase 5: QA with evidence

- Run `tools/gate.mjs <dist> --full`, then fix and re-run until clean.
- **Look at every contact sheet and walk frame at full size.** Scripts have missed a collapsed
  footer, a wrong cover from look-alike file names, and alignment the owner saw at once.
- Test 3D on the **real graphics chip** (`walk.mjs` does by default) and with squeezed GPU memory
  (`--lowmem --video`).
- Check states: menu open, forms filled, errors, success, cart, checkout, booking steps.
- Compare side by side with the old site.
- Tick every line of `docs/CHECKLIST.md` with an evidence path.

## Phase 6: Handover and the feedback loop

- Give the review link and a short report: what changed, what's waiting on the client, time spent.
- The owner runs production deploys and merges. Ask before any production deploy or push to main,
  every time; an OK once is not an OK forever.
- Feedback arrives as screenshots. Read them with [feedback.md](feedback.md). Fix the issue on
  **every page with the same pattern**, re-run the gate, push, and report briefly.
- Save every new standing rule to memory and to this plugin's [feedback.md](feedback.md).

## Reporting style

- Short. Lead with what's done and the link, then what's waiting and on whom.
- Give honest numbers (scores, fps, sizes). If a test failed or a step was skipped, say so.
- Offer one recommendation, not a menu, unless the choice is genuinely the owner's.
