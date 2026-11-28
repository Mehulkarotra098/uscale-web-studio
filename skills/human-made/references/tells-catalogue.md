# Tells catalogue

The IDs match `tools/ai-tells.mjs`. Each entry: what it is, why it reads as generated, what to do instead.
"Allowed with a reason" means: fine when the brand's material calls for it, and the reason is written in `DESIGN-SYSTEM.md`.

## V: the look

**V1 Only a default sans.** All text in Inter, Roboto, Poppins, Montserrat, Geist, DM Sans, Manrope or the system font.
- *Why it reads as generated:* it's the zero-decision choice; the page has no type voice.
- *Instead:* pick a display face from the brand's history and material (Eczar for heritage, Bricolage for a playful creator), pair it with a reading face, and test both on the real headline. A neutral sans for body is fine; it shouldn't be the only voice.

**V2 Trend italic serif accent word.** One word in each headline set in Instrument Serif, Playfair or Fraunces italic.
- *Why:* the most-copied headline device of 2024–26, and every assistant's go-to for "premium".
- *Instead:* emphasis through the concept: scale, weight, a drawn underline, a colour from the brand, or nothing. Allowed with a reason, at most once per page.

**V3 Purple/indigo gradients.** Indigo-to-violet or blue-to-purple backgrounds, buttons, borders.
- *Why:* the SaaS default since 2021; it means "nobody chose a colour".
- *Instead:* one colour family from the client's photos and materials, tested on a palette board. Gradients only as photo scrims or real light.

**V4 Gradient text.** Headlines filled with a gradient via `background-clip: text`.
- *Why:* a builder favourite that reads as decoration standing in for an idea.
- *Instead:* solid ink. Let the image or graphic carry colour. Allowed for a brand sheen with a reason (a creator's name with a light sheen across it).

**V5 Framework default colours.** Tailwind's indigo-500, slate-900, gray-50 and friends.
- *Why:* they're literally the defaults; a designer recognises the hex codes.
- *Instead:* named tokens in the brand's own language (Chuna, Geru, Patina, Bronze), tuned on the photos.

**V6 Frosted-glass cards.** `backdrop-filter: blur` on content cards.
- *Why:* glassmorphism is a template staple. It also costs frames over live canvases.
- *Instead:* lifted surfaces with top light and an edge, a solid tone from the palette, or the photo itself. A blurred header bar is fine.

**V7 Glow blobs.** Big blurred colour circles behind the hero.
- *Why:* filler that says "modern" without saying anything.
- *Instead:* a signature pattern from the client's motif, or real light in a real photo or 3D scene.

**V8 Emoji as icons.** 🚀 ✨ 💡 🔒 in headings, buttons, badges and bullets.
- *Why:* the fastest tell of all.
- *Instead:* one custom line-icon set (1.5px on a 24px grid), each item its own glyph. Emoji belong only in quoted real captions.

**V9 Icon + title + line card grid.** Three, four or six identical cards: an icon in a tinted square, an h3 and one sentence.
- *Why:* the most recognisable generated layout there is.
- *Instead:* rows with a real project photo per service; a sticky model that highlights the hovered part; a drawn process chain; a comparison. Each item looks different because its content is different.

**V10 Pill badge over the headline.** "✨ New: …" or "Trusted by 10,000+" in a rounded pill above the H1.
- *Why:* SaaS landing default.
- *Instead:* an eyebrow that does wayfinding (the place, the discipline: "Commercial architects in Pune"), or nothing.

**V11 Centred hero stack.** A centred H1 with a centred pair of buttons under it (and usually a screenshot).
- *Why:* the first layout every generator produces.
- *Instead:* compose from the subject: the client's film full-bleed with words at one edge, a person cut out with the name behind them, a model in space. Asymmetry with a reason.

**V12 Stock icon set.** Lucide, Heroicons, Feather or Font Awesome used as-is.
- *Why:* recognisable at a glance in their default stroke and corners.
- *Instead:* draw the set, or redraw a stock set to the brand's stroke, corners and terminals.

**V13 One radius on everything.** 70%+ of rounded boxes at 12, 16 or 24px.
- *Why:* framework defaults applied everywhere.
- *Instead:* one signature shape used sparingly (one large corner per screen), square elsewhere, or radii tied to the motif.

**V14 Framework default shadows.** Tailwind's `shadow-lg` and `shadow-xl` values.
- *Why:* the same soft shadow as a million generated cards.
- *Instead:* one light direction for the whole site, matching the 3D and photos; shadows only where something is really lifted.

Not auto-detected, but check by eye:

- **V15 The generic section sequence.** Hero → logo cloud → 3 features → stats → testimonials → pricing → FAQ → CTA band → footer, in that order with that look. Build the sequence from the visitor table and the story instead.
- **V16 Bento grid** of mismatched tiles with icons. Use it only when the content really is a set of unequal things.
- **V17 Generated people and products.** Faces and products that "look AI". Use real photos, or none.
- **V18 Default grain plus aurora gradient** behind everything. Flat colour unless the brand wants texture.

## M: motion (checked by eye with `walk.mjs`)

- **M-a Uniform fade-up.** Every element rises 20–30px with one duration and stagger. *Instead:* moves chosen per job (line reveals for headings, unveils for images, count-ups with pictures, a draw for lines) from a named M-series.
- **M-b Tilt cards and cursor blobs on every page.** *Instead:* a context cursor with real states, on desktop only, and hover sets that suit the card.
- **M-c Typewriter headlines, spinning gradient borders, aimless marquees.** *Instead:* motion that tells the concept (the drop travels the story; the building assembles).
- **M-d Parallax on everything.** *Instead:* depth on large images and collages only, and never on hero art.

## C: copy

**C1 Machine words.** Elevate, seamless, unlock, harness, leverage, foster, delve, tapestry, realm, game-changer, cutting-edge, state-of-the-art, world-class, captivating, vibrant, truly, pivotal, robust, holistic, synergy, empower, thrive, testament, innovative, crucial, tailored, bespoke, curated, transformative, immersive, meticulous, unparalleled, journey, landscape, "at the heart of", "peace of mind", "take it to the next level".
- *Instead:* the concrete thing. A facade "shades the glass"; it doesn't "optimise solar performance". Keep a word like *bespoke* only when it's the client's own (a tailoring label that calls itself "Bespoke Fashion").

**C2 Em dashes.** Dashes used for drama ("wasn't just about X — it was about Y").
- *Instead:* a comma, or two plain sentences. Aim for none in body copy.

**C3 Contrast frames.** "Not just X, but Y", "more than a…", "goes beyond", "we don't just…", "X, not Y" repeated.
- *Instead:* say what it is. One contrast per page at most, when it's the actual point.

**C4 Template openers.** "In today's fast-paced world", "Whether you're…", "When it comes to", "Imagine…", "Look no further", "Ready to transform…?", "Welcome to".
- *Instead:* start with the fact or the person.

**C5 Unsourced round-number stats.** "10,000+ happy customers", "99.9% uptime", "5× faster", "24/7".
- *Instead:* real numbers with a source, each with its picture. No number without a source.

**C6 Placeholder people and brands.** Sarah Johnson, John Doe, Acme, lorem ipsum, `[Your Company]`.
- *Instead:* real people with permission, or no testimonial section until real ones exist.

**C7 Exclamation marks.** *Instead:* none outside real quotes.

**C8 Even rhythm.** Every sentence 12–16 words, a spread under ~5.
- *Instead:* let a three-word sentence stand next to a long one.

Also check by eye:
- three abstract nouns in a row ("innovation, collaboration and productivity")
- a tidy moral at the end of each paragraph
- a rhetorical question answered at once
- fragment slogans ("No fluff. Just results.")
- "Your X, reimagined"
- "Built for X. Designed for Y."
- vague subjects ("businesses", "modern workplaces") where "you" or "your team" fits

## K: code and leftovers

- **K1 Builder generator tag.** `<meta name="generator">` naming a site builder or AI tool. *Instead:* remove it. Framework tags (Astro, Next.js) are harmless.
- **K2 Tell-tale comments.** `<!-- Hero Section -->`, "generated", "AI", "TODO", "placeholder" left in shipped HTML. *Instead:* strip comments from production output.
- **K3 Starter leftovers.** "Vite + React" or "Create Next App" titles, `vite.svg` or `next.svg` favicons, starter OG images. *Instead:* a real title, favicon and share image per page.
- **K4 Trend class names.** `glass`, `glow`, `neon`, `gradient-text`, `bento`, `aurora`, `shimmer`. Usually they mean the trend is on the page too. *Instead:* names from the brand and the component (`h-card`, `px-card__name`).
- **K5 Attribution** in commits, PR text, `README` or `package.json` (checked by hand). *Instead:* the work ships under U Scale, with commits as the account owner.
