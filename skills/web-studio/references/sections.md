# Section craft: laws, compositions, recipes

## The laws (every section, every page)

1. **Surface + subject + content.**
   - Surface: a background with its pattern.
   - Subject: an image composition, a graphic, 3D, or a big statement.
   - Content: eyebrow, heading, text, action.
2. **Every number gets a picture, every block becomes a visual.** People are "very lazy to read".
   Turn tables and lists of facts into things that move: price cards with page stacks, a receipt that
   prints, a phone that cycles screens, two cards compared, an illustrated map, a chain that reduces
   33 → 3 + 3 → 6. Keep the words in the markup (search, `llms.txt`, schema).
3. **Every image is composed** (A–F below).
4. **Three-beat entry:** surface draws → subject reveals → content lines rise.
5. **Distinct per section.** No graphic, model or image repeats across sections or pages.
6. **Finished, not described.** Show the finished state by default; motion plays on reveal.
   "Every block is a picture people can play with, not text to read."

## Image compositions

| Type | Composition | Use |
|---|---|---|
| A | Full-bleed cinematic 21:9 / 16:9, gentle parallax, caption chip | Heroes, section breaks |
| B | Signature-corner frame with an unveil | Featured cards, founder portrait, CTA panel |
| C | Layered collage: 3 images at 3 depths, overlapping 10–20%, soft shadow, parallax 0.6×/1×/1.4× | About, founder, team, on-site chapters |
| D | Editorial 7/5 pair: landscape and portrait, bottom-aligned, pull quote between | Project chapters, service proof |
| E | Sticky stack (cards pin and slide over) | Project lists, reviews, process steps (on phones too) |
| F | Mosaic with 3 fixed ratios and a lightbox | Galleries |

Covers: the **front view** is the first picture of every building project and its cover everywhere.
Show buildings over interiors when the client leads with architecture.

## Stats with pictures

| Stat | Picture | Animation |
|---|---|---|
| Years | Timeline filmstrip of work by year | Line draws while the count rises; photos pop as it passes |
| Area | The best built photo with an SVG outline and a calculated scale bar | Outline draws, then fills at 18%; photo settles 1.08 → 1 |
| Project count | A distinct graphic (a field of small models), not a square mosaic | Items light up with the count |
| Days / timeline | A segmented line over a site photo | Segments fill as the count rises |
| Rating | Stars filling to the real score | Fills on reveal |
| Countries | A turning globe or drawn map with every place named in the text | Pins rise in order |
| Reduction (33 → 6) | A chain with a medallion at the end | Each step drops in |

Confirmed facts only. A number without a source stays out of production.

## Home sections (adapt to the client)

| Section | Recipe |
|---|---|
| Entrance | Draws the brand mark, shows real loading progress, holds 1.2–2.2s, skips on any input, logo flies into the header. Never overlaps the logo. No white flash. |
| Hero | The client's **own best film or photo, in original colour**, is the star. Headline modest (about 14 characters a line, balanced). Film settles 1.12 → 1. Eyebrow → H1 lines → buttons → scroll cue. Words leave before the frame changes. Hero art never moves with scroll. Phone: no pin. |
| Featured work | Heading, "All projects", a "01 / 05" counter. Sticky stack of cards at about 82vh with an unveil. On phones, also a stack (pin and slide), never a swipe row. |
| Proof | Dark surface with a pattern, a word-fill statement, 3 stats with pictures, **real client logos** (monochrome). |
| Founder | **Only the founder's own portrait** (4:5, signature corner). Name and title as the H2, their quote, credentials, a magnetic CTA. |
| About | Collage (C), two short paragraphs, link. |
| Process | A pinned 3D model (≤1.5 screens): assembles, separates into labelled layers synced to a list, reassembles. Phone: explodes as you pass, no pin. Or a drawn step-by-step evolution (drawn form evolutions were the most-loved piece on one site). |
| Services | Rows, not tiles: number, title, hook, a real project photo, an arrow. Optional live model on the left that highlights the hovered service's part. |
| Blog | Lead post plus two stacked. Every slot filled. |
| CTA | Dark surface with a flowing pattern, a line-reveal headline, the form, then Call · WhatsApp · Email. |
| Footer | Big sign-off, four columns, full logo, socials. Must not break on scroll. A home page that ends on an end card ends there: a footer after it reads as broken. |

## Other page types

- **Project:** a cinematic hero (A), on-site collage (C), chapters (D), a drawing-to-reality slider,
  a gallery (F), and area/floors/timeline as stats with pictures.
- **Service:**
  - a 3D or graphic hero, its own model (never reuse one across service pages)
  - proof pairs and a "how we work" dark band
  - a per-service interactive tool where it fits (a name calculator, a breath timer, a feasibility sheet)
  - a CTA
- **Team:** larger photos in one tone, well arranged, no hover effect on people. Never invent a team size.
- **Connect:**
  - a live map or drawn map with every city in the text
  - a distinct graphic for each contact card and the form
  - "Talk to the architect" with a project picker
- **Blog post:** reading progress bar, figures for numbers, a CTA band at the end, the same finish as the home page.
- **Legal / 404:** same type and finish, with a header strip with a pattern.
- **Pitch deck page:**
  - each slide is a canvas scaled to the window (1280×720 units), phones get their own 380-unit layout
  - headlines in `min(px, cqi)`
  - a branded sweep between slides
  - Save as PDF via `@page`
  - test 1920×1080, 1280×720 and 1440×626
- **Free tools** (card maker, QR): the tool is the hero; defaults match what users actually do
  (QR → a pasted link, not a vCard); outputs print-accurate.

## Grids: the same rules everywhere

- No grid of identical-looking images. Each card gets a real, different image.
- Repeated information (a shared label) appears once, not on every card.
- Fixed-column alignment: text length never shifts anything.
- The whole card is the link, with a clear hover.
- Floating buttons never cover content.
- No blank areas. No 3×N grids of identical icon-title-line cards: that's the most recognisable
  generated layout there is.

## Signature patterns

- Each page has its own background pattern, oversized, bleeding off the edges. It draws on entry,
  then drifts or turns gently. Examples: Flower of Life hairlines on dark sections at 14–18%;
  flowing timber-fin lines that sway away from the cursor; a kolam line.
- Patterns are never cut mid-section: they flow or fade.

## Blueprint template

See `templates/docs/blueprint.md`. One file per page:

```
# <Page> — <URL>   (title/meta kept: yes)
Goal: <what the visitor must believe or do>
Length: desktop ≤ N screens, phone ≤ N
## S1 <name>
Surface: <colour token + pattern>
Subject: <composition A–F / graphic G# / statement>  Images: <exact files + ratio + object-position>
Content: eyebrow / heading / text / CTA (client's words)
Motion: beat 1 <M#>, beat 2 <M#/G#>, beat 3 <M#>
Phone (390×620 visible): <layout + motion differences>
Stats → pictures: <list>
```
