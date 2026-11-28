---
name: human-made
description: Makes websites, pages and copy read as hand-made by a senior design studio, so nobody can tell they were template-built or machine-made. Lists the visual, motion, copy and code tells that give generated work away (default palettes, trend fonts, emoji icons, glass cards, centred badge heroes, icon-card grids, machine words, em dashes, "not just X but Y", placeholder names, starter leftovers), what to do instead, and the checker that scores a site. Use when designing or writing anything for a client site, when copy must sound human, before any handover, or when someone says it "looks AI", has "AI texture", "looks like a template" or "no one should be able to tell".
---

# Human-made

"No one should be able to tell it's AI." Not by the look, the motion, the words or the code.

Generated work isn't recognised by any single mistake. It's recognised because **every decision is
the default one**: the first palette, the first font, the first layout, the first word that comes
to mind. A designer spots defaults instantly. Human work is recognisable because its decisions are
**specific to this client** and some of them are surprising.

So the rule is not "avoid this list". It is: **every choice needs a reason that comes from the
client's material**, written down in `DESIGN-SYSTEM.md`. The list just shows where defaults hide.

## Run the checks

```
node <plugin>/tools/ai-tells.mjs <dist or url>     # visual + copy + code tells, score /100
node <plugin>/tools/voice-lint.mjs <dist or draft.md> -v   # copy only, fast, per page
```

Ship at **90+**, with each remaining
finding explained by the brand. Then look at it yourself: a checker finds defaults, not taste.

## Where the defaults hide

The full catalogue, with why each reads as generated and what to do instead, is in
[references/tells-catalogue.md](references/tells-catalogue.md). The short version:

**Look**
- Palettes everybody gets first:
  - dark navy with an indigo-violet gradient and glow blobs
  - cream with near-black text and one terracotta accent
  - white with Tailwind blue
- One default sans everywhere, or Inter plus an italic serif accent word.
- The centred hero: a "✨ New" pill, a giant gradient headline, a sub, two buttons, a screenshot in a glass frame.
- Three or six cards, each a stock icon in a tinted square, a title and one line.
- "Trusted by" grey logo cloud, stats row (10k+, 99.9%, 24/7), testimonial cards with circle avatars and five stars, a bento grid.
- One radius (16px) and one soft shadow on everything; frosted glass; grain and aurora gradients by default.
- Emoji as icons.

**Motion**
- Everything fades up 24px with the same timing.
- Tilt cards, a cursor blob, a typewriter headline, a spinning gradient border, marquees with nothing to say.

**Words**
- Elevate, seamless, unlock, empower, stunning, robust, cutting-edge, game-changer, tailored, journey.
- "Not just X, it's Y". "In today's fast-paced world". "Whether you're X or Y".
- Em dashes for drama, three abstract nouns in a row, a tidy moral at the end of every paragraph.
- Every sentence the same length.
- Fragment slogans ("No fluff. No jargon. Just results."). "Your X, reimagined."
- Placeholder people (Sarah Johnson, CEO) and round stats with no source.

**Code**
- A generator meta tag, comments like `<!-- Hero Section -->` or "generated", starter titles and favicons.
- Class names like `glass`, `glow`, `gradient-text`, `bento`.
- Tool attribution in commits.

## What makes work read as human

Detail: [references/human-signals.md](references/human-signals.md).

1. **Specifics from the client's world.** Their film, their buildings, their handwriting, their
   WhatsApp lines, their city's streets on the map, the real number with its source. Generators
   can't invent these, so they're the strongest signal there is.
2. **One idea, pushed far.** A concept line ("Every building starts as a line") that shapes the
   graphics, the motion and the words, so the site feels authored.
3. **Editorial decisions.** What's left out, what's big, what's tiny, what's asymmetric and why.
   Varied section structures; density that changes with the content.
4. **Type and colour with a history.** Faces and tokens chosen from the brand's region, craft and
   material, named in the brand's own language.
5. **Drawn things.** A custom icon set, a hand-built map, a motif taken from the client's own mark.
6. **Copy with a voice.** The client's register, their quirks kept, uneven rhythm, concrete nouns and
   plain verbs, "we" and "you", no filler.
7. **Truth.** Real names, real quotes, real photos. Nothing invented reads as invented sooner or later.

## Writing rules

Full brief: [references/voice.md](references/voice.md). In short:
- Plain, specific, first person ("we" or "I"), "you" for the reader.
- None of the machine words. No em dashes in body copy (use a comma or two sentences).
- No "not just X but Y", no template openers, no rhetorical question answered straight away, no three
  abstract nouns, no moral at the end of a paragraph, no exclamation marks outside quotes.
- Mix short and long sentences.
- Keep facts, numbers, names, headings, links and search phrases exactly; never add new claims.
- When in doubt, cut words rather than add them. Don't swap one cliché for another.

## Honesty is part of it

"Human-made" is about craft, not concealment. Rights metadata stays truthful (an image made by a model is
labelled as such in its DigitalSourceType), testimonials are real, and nothing pretends to be a person
who didn't say it. The goal is work so specific and well made that the question never comes up.
