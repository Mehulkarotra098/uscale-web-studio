# QA checklist: nothing is shown until every box is ticked, with evidence

Copy into the repo as `docs/CHECKLIST.md`. Every tick needs proof: a screenshot path, tool report or measured number.
Run `tools/gate.mjs <dist> --full` first; it covers the lines marked ⚙.

## A. Process
- [ ] Study, research, design system, motion doc, blueprints and roadmap exist in `docs/`
- [ ] Every page is built from its blueprint; `STATUS.md` is current
- [ ] ⚙ Every page walked at 1440×626 and 390×664 with full motion; every frame looked at **by eye**

## B. First impression (each page, desktop and phone)
- [ ] Who, what and where are clear within 3 seconds
- [ ] One focal point, one H1 (⚙ on the first screen), one main action
- [ ] ⚙ No empty or near-empty screen; no blank areas in cards
- [ ] ⚙ Nothing under the header, badges, the WhatsApp button or consent UI
- [ ] Clearly better than the old site (screenshot pairs in `qa/compare/`)

## C. Human-made
- [ ] ⚙ `ai-tells.mjs` site score 90+; every remaining finding has a written brand reason
- [ ] ⚙ `voice-lint.mjs`: no page over 4 tells per 1000 words; em dashes gone from body copy
- [ ] Type, palette and icons chosen from the brand (reasons in DESIGN-SYSTEM.md), not defaults
- [ ] No centred badge-headline-two-buttons hero, no icon-title-line card grid, no stock icon set as-is
- [ ] No AI attribution in commits, comments, meta tags or file names

## D. Typography
- [ ] Only the chosen families load
- [ ] ⚙ No text under 13px (11.5px floor for credits on phones)
- [ ] Body 17–19px, line height 1.6–1.7, line length ≤ 72ch
- [ ] No single word alone on the last line of any heading or lead
- [ ] Heading levels never skip; accent face at most once per headline

## E. Layout and every size
- [ ] One left edge per section; spacing-scale values only
- [ ] ⚙ No sideways scroll, off-edge or clipped text at all 17 matrix sizes; contact sheets checked by eye
- [ ] ⚙ Nothing overlaps while scrolling; two models never appear together on a phone; the footer stays intact
- [ ] Never three dark sections in a row; patterns flow and are never cut
- [ ] Header state correct over every hero

## F. Phone
- [ ] ⚙ `phone-audit.mjs` clean at 360, 375, 390, 430: taps 44px+, no swipe rows, no tiny text
- [ ] Designed for ~390×620 visible; tested opened from Instagram
- [ ] States captured: menu, forms, errors, success, cart/booking
- [ ] Words never over a face at any phone height

## G. Images
- [ ] ⚙ Sharp everywhere, never upscaled, quality not lowered
- [ ] Allowed ratios only; no text baked into covers gets cut; front views as covers
- [ ] Every image composed (A–F) with a reveal; no image-type captions on screen
- [ ] Right image in the right place (look-alike file names checked)
- [ ] Rights metadata in every size and format; honest DigitalSourceType

## H. Motion
- [ ] Smooth scroll, reveals, pins, cursor all work with full motion
- [ ] **Nothing from an approved version removed** (diff against git)
- [ ] ⚙ `?motion=full` works with animation effects off; reduced mode calm, not dead
- [ ] Entrance never overlaps the logo, is skippable, no white flash
- [ ] ⚙ No text block left invisible after scrolling past it
- [ ] Hero art doesn't move with scroll

## I. 3D and video
- [ ] Every model whole and framed at every size, breaks into parts, touch-grabbable on phones
- [ ] ⚙ 60 fps desktop on the real chip; 50+ on a mid phone (4× CPU throttle profile)
- [ ] ⚙ Low GPU memory run (`--lowmem --video`) shows no missing tiles
- [ ] Each graphic has a poster and fallback; nothing repeats across sections
- [ ] ⚙ No stalled videos; under ~15–25 MB per full scroll; one download line

## J. Content and truth
- [ ] Client's own words and voice; read as a lay visitor end to end
- [ ] No invented facts, testimonials, stats, clients, awards, team details; unconfirmed facts blocked
- [ ] Full logo everywhere; phone, WhatsApp and email links work (WhatsApp opens the right chat)

## K. SEO / AEO / GEO
- [ ] Every old URL works with its trailing slash; titles, metas, canonicals unchanged unless logged
- [ ] JSON-LD graph, sitemap, robots, `llms.txt`, AI crawlers allowed, RSS where there's a blog
- [ ] OG image per page with the real logo (subject in the middle square)
- [ ] Lighthouse SEO 100 on the review link; preview `noindex`

## L. Performance and accessibility
- [ ] LCP < 2.5s, CLS < 0.05, INP < 200ms
- [ ] First-load JS ≤ 100 KB gzip; 3D only where used; contexts lazy and paused off screen
- [ ] WCAG 2.2 AA: contrast, keyboard, visible focus, readable with JS off

## M. Conversion and handover
- [ ] A contact path on every page; forms validate inline and show a success panel with alternatives
- [ ] Everything committed and pushed; the review link shows the latest commit
- [ ] Short report ready: link, what changed, what's waiting on whom
