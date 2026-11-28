---
name: web-studio
description: U Scale's complete method for designing and building world-class, motion-rich websites and landing pages that read as hand-made by a senior studio, never as a template or machine output. Covers study, research, concept, design system, section craft, motion/3D/video, phone-first build at any screen size, copy in the client's voice, SEO/AEO launch, the QA gate with evidence, and reading client feedback. Use when starting, redesigning, building or polishing any client site, landing page, portfolio, pitch page or web tool; when asked for "world class", "wow factor", "dynamic", "Awwwards level" or "premium"; or when screenshot feedback arrives on a site.
---

# Web studio method (U Scale)

Built from real client rounds (an architecture studio, a heritage décor brand, a creator portfolio, a
water-treatment story site, a perfume house, a numerology studio, a fashion label) and U Scale's own
site: what was approved, what was rejected, and why.

**The bar.** Awwwards Site-of-the-Day level on **every** page, legal pages included. The client's
current site should "look like a joke next to it", and they should want to replace it the same day.
A competent template is a failure. So is anything a visitor could recognise as generated. Builds
rejected before were called "no wow factor", "took too much Dribbble", "not dynamic", "very raw",
"cheap as hell, no polish" and "everything is broken".

**Two tests every screen must pass:**
1. **Wow test.** Does this screen have one idea, done with restraint, that this client could own?
2. **Human-made test.** Could a designer tell what made it? If any part looks like a default
   (template, page builder, assistant), it isn't finished. See the `human-made` skill.

## Before anything

- Read the project's memory and docs first. Project rules override this skill.
- **Continue, don't restart.** When work exists, extend its plan and files; never write a fresh plan
  over an approved one.
- Work locally: no shared online docs, no publishing pages; headless Playwright (not a browser
  extension) to view sites.
- Keep updates short. Give time estimates. Show nothing partial: a round is shown only when the
  QA gate has passed and you have looked at every frame.
- No tool or AI attribution anywhere in client work: not in commits, PR text, code comments, meta
  tags or file names. The work ships under U Scale (commits as the account owner).

## The phases (each ends in a file in the repo's `docs/`)

Templates for every file: `templates/docs/` in this plugin. Full detail: [references/process.md](references/process.md).

| Phase | Output | Gate |
|---|---|---|
| 0 Study "religiously" | `study.md`: every page, URL, title, meta; the client's voice; a visitor table; every asset they sent | Nothing in the brief left unread |
| 1 Research, then invent | `research.md`: ~200 niche references + 8–10 real leading firms, measured; the gap this client can own | Patterns noted, no layouts copied |
| 2 Concept and system | `DESIGN-SYSTEM.md`: one concept line, 2–3 palettes tested on the client's real photos, type, grid, tokens, signature shape | Palette board PNG reviewed |
| 3 Plan | `ROADMAP.md`, `MOTION.md` (M- and G-series), `blueprints/<page>.md`, `CHECKLIST.md`, `STATUS.md` | Every section has surface + subject + content |
| 4 Build, phone first | Foundation → shared modules → each graphic on its own `/dev/` page → pages → OG images | Each section built at 390 then 1440 |
| 5 QA with evidence | `tools/gate.mjs --full`, then every frame by eye | Every checklist line ticked with a file path |
| 6 Handover and feedback | Review link, short report, then fix rounds | Fix the pattern on every page, not one spot |

If the client says "improvise" or "full freedom", decide yourself and report after. If the brief
says "plan until satisfied", plan, critique, re-plan, then build without waiting for approval.

## The laws of a section

Detail: [references/sections.md](references/sections.md).

1. **Surface + subject + content.** A background with its own pattern, a composed image / 3D / big
   statement, then eyebrow, heading, text and action. Text on a flat colour alone is unfinished.
2. **Every number gets a picture, every block gets a visual.** People don't read tables or
   paragraphs of facts. Stats become small films, comparisons become side-by-side cards, processes
   become drawn chains. Keep the words in the markup for search and answer engines.
3. **Every image is composed** (types A–F), never just placed.
4. **Three-beat entry:** surface → subject → content.
5. **Each section gets its own graphic or model.** Nothing repeats across sections or pages.
6. **One idea per screen, one focal point.** Images lead, text supports.

## Design system

Detail: [references/design-system.md](references/design-system.md).

- **One concept line** drives motion, graphics and copy. Examples: "Every building starts as a line",
  "A lit niche", "Perfume that rises", "Edited films you scroll through".
- **Colour:** one family, named tokens, tested on the client's real photos. Plan a light/dark rhythm,
  never three dark sections in a row, and blend backgrounds between sections. Contrast 4.5:1+.
- **Type:** chosen from the brand's history and material, not from what's trending. Display at
  weight 500+, never thin. One accent face at most, used once per headline at most, and only with a
  written reason (the trend italic serif is a known machine tell).
- **Layout:** 12 columns, one left edge per section, spacing scale only, allowed image ratios only
  (16:9, 3:2, 4:5, 21:9; 1:1 for portraits only). No square project images.

## Motion, 3D and video

Detail: [references/motion-3d-video.md](references/motion-3d-video.md).

- **"Edited films you scroll through"**: one idea done with restraint; beats that fire at a scroll
  threshold and play in real time (scroll moves the camera, it doesn't scrub everything); one focal
  subject per frame; a few signature transitions, not many tricks.
- A named **motion library (M-series)** and **graphics library (G-series)**, invented per client and
  used everywhere.
- **Never remove or shorten motion, live 3D, or a model's parts** to gain speed, tokens or length.
  Speed comes from how things run: a shared engine, lazy creation, pausing off screen, warm-up.
  If a limit conflicts with motion, keep the motion and say so.
- **Reduced motion = calm, never dead.** Add `?motion=full` for review machines that have Windows
  "Animation effects" off.
- **3D lives in the hero** (one WebGL scene per page). Sections are 2D motion graphics with depth.
  Hero art never drifts or sinks with scroll; pointer tilt is fine.
- Effects belong to story moments. Whole-page distortion reads as broken, not as wow.

## Every screen size, phone first

Detail: [references/phone-and-sizes.md](references/phone-and-sizes.md).

- It must look perfect at **any** width **and** height. The owner's laptop window is about 1440×626,
  and a phone in Instagram's browser shows about 390×620. Size from both sides (`min(vw, vh)`).
- **Phone at desktop's level**: cut between full-screen title cards and full-bleed media, never small
  type above a small image.
- **No sideways swipe rows on phones.** Cards pin and stack as you scroll. Chips wrap.
- Nothing hover-only. Tap targets 44px+. One 3D model on screen at a time. Sticky Call · WhatsApp · Enquire bar.

## Copy and truth

Detail: the `human-made` skill and [references/copy-and-truth.md](references/copy-and-truth.md).

- The client's own words and voice, learned from their site. First person plural for a studio ("we"),
  first person singular for a founder-led brand ("I"), "you" for the reader.
- **Never invent** facts, numbers, testimonials, clients, awards, props or quotes. Unconfirmed facts
  are marked and blocked from production.
- Read every line as a lay reader before shipping: labels say what they are, no jargon, no negative
  readings, no promises.

## Media

Detail: [references/media.md](references/media.md).

- Never lower image quality. AVIF/WebP from the originals, or byte-identical originals when the
  project says so. Never upscale. Real photos only: the client's, or licensed web photos with credits.
  Never drawn stand-ins, emoji or stock clichés.
- Never put words over a face, never crop a face. Portrait cut-outs with a video-matting model.
- Every published image carries EXIF + XMP rights metadata.

## SEO, AEO, launch

Detail: [references/seo-launch.md](references/seo-launch.md). Keep every URL, title and meta;
JSON-LD graph, sitemap, `llms.txt`, AI crawlers allowed, OG image per page; Lighthouse SEO 100.
Preview stays `noindex`. Production deploys and merges are the owner's call, every time.

## Hard rules from feedback

The full list with the story behind each is in [references/feedback.md](references/feedback.md).
The ones broken most often:

- Change **only** what was asked. Approved sections stay byte for byte; don't "refine" what wasn't named.
- Before a big visual change, show **one frame or option** first, not a whole rebuilt look.
- A competitor screenshot means "take the idea". Design our own from the visitor's needs.
- Fix a reported problem **on every page where the pattern appears**, then re-run the gate.
- Check symbols against the client's culture (arches read as mosques, a crescent lamp read as a
  face, the lotus and elephant are party symbols, torana read as torii). No religious buildings or
  political symbols in brand art.
- The full logo always. No image-type captions ("Render", "Built photo") on screen.
- No "concept" look, no labels, no "AI texture": flat and finished unless the brand calls for grain.

## Reading the client's words

| They say | It means | Do |
|---|---|---|
| "no wow", "not world class" | First screen and signature moments are flat | Stronger hero idea, live 3D, bolder composition |
| "not dynamic", "you removed the dynamicness" | Motion missing or cut | Restore all earlier motion from git, then add choreography |
| "took too much Dribbble", "make OG ideas" | It looks referenced | Invent from the client's own story and material |
| "looks lame", "needs depth" | Graphic too simple | Layers, light, secondary motion |
| "very raw", "not perfect" | Finish | Alignment, consistent frames, designed transitions, no empty screens |
| "breaking", "overlap", "alignment" | Fails at some size or scroll point | Fix, then sweep every page at every size |
| "same everywhere", "stitched" | Repetition | A distinct graphic or model per section and page |
| "AI texture", "looks AI", "concept look" | Gloss, noise, generated feel | Flat, real, finished; real photos |
| "improvise", "full freedom" | Decide yourself | Make the call, report afterwards |
| "be quick", "10 min" | Time pressure | Do exactly what's asked; no full re-checks unless needed |
| "check nothing is left" | This session's work only | Since the last merge; never act on old PRs |

## Tools

QA tools are in this plugin's `tools/` folder:
`gate.mjs` (everything), `matrix.mjs` (17 sizes), `phone-audit.mjs`, `walk.mjs` (motion, fps,
reduced motion, video), `ai-tells.mjs` (human-made score), `voice-lint.mjs` (copy). See `tools/README.md`.
The motion starter kit (tokens, M-series, `?motion=full`, SplitText cleanup) is in `kit/`.

## Case files

What each client taught us, with the rejected versions: [references/case-files.md](references/case-files.md).
Read the closest one before starting a similar project.
