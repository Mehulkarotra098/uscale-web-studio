# Design system: what to decide, and the defaults that worked

Replace the example values with the client's own. Keep the structure and the limits.
`kit/tokens.css` has these as CSS custom properties, ready to edit.

## 1. The idea in one line

Write one line: "Every building starts as a line." Then hold these:
- **One idea per screen**, one focal point.
- **Images lead, text supports.**
- **Motion explains or delights, never delays.** No blank screens.
- **Same premium standard on every page**, blog posts and legal pages included.
- **Craft over gimmick.** Cut "designer" details that serve nothing: sheet numbers, CAD crosshairs,
  fake loaders, clocks, dimension-line dividers.

## 2. Colour

- Make **2–3 palettes and test them on the client's real photos** (a local board PNG). The photos
  bring most of the colour; the palette frames them.
- **One family**, named tokens in the brand's own language (Chuna, Geru, Kajal, Haldi for a heritage brand;
  Paper, Patina, Bronze for an architecture studio). No colours outside the family.
- Don't overclaim colour psychology ("blue = trust"). Choose what fits the personality and flatters the work.

| Role | Architecture studio | Heritage décor | Perfume house | Water-treatment story |
|---|---|---|---|---|
| Page | Paper `#F4F2EE` | Chuna `#F6EFE0` | Bone paper | Ice `#EAF8FD` |
| Alt section | Paper-2 `#EBE7E0` | Sand `#EADFC7` | Night black | |
| Text / dark | Ink `#141A19`, Patina `#12302C` | Kajal `#1C1410` | Ink | `#152635` |
| Accent | Bronze `#A48064` (text `#7A5A42`) | Geru `#A63D21`, Haldi `#E0A526` | Robe red `#8E1D22` | `#0C52E5` |

**The default-palette trap.** Three palettes give a site away as generated:
- **The SaaS look:** dark navy, indigo-to-violet gradient, glow blobs.
- **The assistant "editorial" look:** cream page, near-black text, one clay or terracotta accent, and an italic serif accent word.
- **The startup look:** pure white, Tailwind blue/indigo, grey-500 body text.

Cream can be right (an architecture studio, a creator portfolio and a heritage brand all used warm paper), but only when the client's
material earns it: the architecture's own tones, a heritage lime wash, a creator's existing feed. Write
the reason in DESIGN-SYSTEM.md. If the only reason is "it looks premium", pick again.

Rules:
- Every text pair 4.5:1 or better. Accents are never body text on light backgrounds.
- **Section rhythm:** alternate light and dark on purpose, never three dark in a row, and blend the
  background between sections instead of a hard cut. Dark sections carry a signature pattern.
- **Photo and film overlays:** a bottom gradient scrim, never a solid plate. The hero film stays in
  its original colour: never grey it.
- A day/night (or any view) switch shows both choices with labels, a sliding thumb, and a one-time
  first-visit note with "Try it".

## 3. Typography

Choose type from the brand's history, region and material, then test it on the real headline:
- Eczar for Indian heritage (a Latin wordmark, no Devanagari in brand type)
- Bricolage Grotesque for a playful creator
- Inter Tight for a precise architecture studio
- Anton for a poster-style agreement

Avoid the face everyone is using this year unless the brand gives a reason.

| Role | Rule |
|---|---|
| Display | Confident, weight 500+, never thin Light |
| Body | A reading face |
| Accent | At most one face, at most once per headline, with a written reason. Don't default to the italic serif word: it's the most common generated-site tell of 2025–26 |
| Numerals | Mono for index numbers and figures only, never labels or buttons |

Self-host fonts, `font-display: swap`, preload the display weight only.

| Class | Size (360 → 1440) | Weight / line height / tracking |
|---|---|---|
| display | `clamp(3.25rem, 1.6rem + 7.2vw, 9.5rem)` | 500 / 0.95 / -0.045em |
| h1 | `clamp(2.6rem, 1.6rem + 4.4vw, 6rem)` | 500 / 1.0 / -0.035em |
| h2 | `clamp(2rem, 1.3rem + 3vw, 4.25rem)` | 500 / 1.04 / -0.03em |
| h3 | `clamp(1.5rem, 1.15rem + 1.5vw, 2.5rem)` | 500 / 1.12 / -0.02em |
| lead | `clamp(1.25rem, 1.05rem + .9vw, 1.75rem)` | 400 / 1.45 |
| body | `clamp(1.0625rem, 1rem + .2vw, 1.1875rem)` | 400 / 1.65 |
| small | 15px | 400 / 1.5 |
| label | 13px, 0.08em tracking | 500, display face |

On short screens, size display type from both sides: `min(Xvw, Yvh)` or container units (`cqi`).

Rules:
- Nothing below 13px (11.5px is an absolute floor on phones, for credits only).
- Body line length 60–72 characters.
- `text-wrap: balance` on headings, `pretty` on paragraphs: no single word alone on a last line.
- One H1 per page, the largest text on the first screen.
- Sentence case. No ALL-CAPS run longer than 4 words.
- Capitals on proper names, disciplines and service names (Numerology, Reiki, Vaastu).
- Labels read correctly where they sit: a caption under a number says what it is ("Total").
- No sentence starts with a digit.

## 4. Layout

- 12-column grid, container max 1600px (or full width with one shared gutter, so header and content share
  a left edge on wide screens), gutters `clamp(20px, 4vw, 72px)`.
- **Spacing scale only:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 200.
- Section padding `clamp(96px, 12vw, 200px)`, never under 72px on phone. No double gaps between sections of the same colour.
- **Alignment:** eyebrow, heading, lead and CTA share one left edge. Fixed grid columns, so text length
  never moves anything (Services rows used `48px 1fr 220px 44px`).
- **Ratios:** 16:9, 3:2, 4:5, 21:9; 1:1 for team and portraits only. Never square project images, because
  text baked into covers gets cut.
- Drawings and document sheets sit flat on a mat at their own ratio: no curve cuts, no crop.
- **Signature shape**, at most one per screen: one large rounded corner `clamp(80px, 12vw, 240px)`, or
  square stepped frames. Check the shape against the culture list (arches!).
- Header 80px desktop, 64px phone. Content never sits under it.
- Small sums and chains stay whole at every width: one sum per line, `white-space: nowrap`, an arrow kept with its item.

**Asymmetry with a reason** beats centred stacks. The centred hero (pill badge, giant headline, two
buttons, screenshot) is the default generators reach for first.

## 5. Components (build in this order)

1. **Header:**
   - full vector logo, at least 132px wide on desktop and 112px on phone
   - nav and a pill CTA
   - transparent over the hero with a scrim, solid after 40px
   - hides on scroll down and returns on scroll up
2. **Phone menu:**
   - a full-screen overlay, with links revealed line by line
   - accordion sub-links
   - a contact block (phone, WhatsApp, email, socials)
   - body scroll locked while open
3. **Buttons:**
   - primary pill 56px tall, with an arrow that slides on hover
   - secondary as an outline pill
   - text links with an underline that draws in
   - magnetic effect only on the hero and final CTAs
4. **Eyebrow:** label with a 24px accent line. It's for wayfinding, not decoration on every section.
5. **Media frame:** blur-up placeholder, an `object-position` chosen per image, and a reveal.
6. **Project card:** 3:2 or 4:5 image, h3, one meta line. The whole card is the link.
7. **Stat:** a number with its picture (see sections.md).
8. **Quote:** large text, a real photo or logo, the full name and role. Only real quotes.
9. **Accordion / FAQ:** cards with plus/minus, built on `button[aria-expanded]`.
10. **Lightbox:** for every gallery.
11. **Form:**
    - floating labels, 56px inputs, inline validation
    - on success, a panel with WhatsApp and phone alternatives
    - where it fits, the form opens WhatsApp with the brief written out
12. **Footer:**
    - a big sign-off and four columns
    - labels at least 13px and 44px tap rows
    - "Designed by U Scale" beside the copyright line, on live client sites
13. **WhatsApp:** a floating button after 30% scroll, hidden over the footer. On phones, a sticky Call · WhatsApp · Enquire bar instead. Check the number opens the right chat.
14. **Booking** (service businesses):
    - tap a service → month calendar of open days → times → details → review → payment
    - payment is Razorpay, or a clearly labelled demo window until keys exist
    - then a confirmation page

Services are never a 3×2 grid of identical icon tiles. Use rows: number, title, hook, a real project
photo, and an arrow in a 44px circle. Each item gets its own glyph, with no icon repeated in a grid.

## 6. Icons and motifs

- One custom line-icon set: 1.5px stroke on a 24px grid, inline SVG. Not a stock set used as-is
  (Lucide, Heroicons and Feather are recognisable at a glance). Draw them, or redraw a stock set to
  the brand's stroke and corners.
- One decorative motif from the client's own mark (a kolam line, timber fins, a lotus line), used in
  only a few places, oversized, bleeding off the edges, and never cut mid-section.
- 3D uses one visual language: clay-white, the brand's material accent, soft studio light on the page colour.
  No neon, no dark sci-fi grids.

## 7. Logo

Redraw fuzzy rasters as clean SVG. Full name always, never shortened (keep the city or descriptor if it's part of the
name). An illegible tagline leaves the header and stays in the footer. The favicon comes from the
real artwork, fills Google's round icon, and comes in 48, 96, 192 and Apple sizes.
