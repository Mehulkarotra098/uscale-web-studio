# Writing so it reads as a person

Adapted from the editor briefs used on an architecture studio's site and on uscale.in (Nov 2026), where
the owner asked for copy that is "real organic and human with proper feeling, no one should be able
to tell it's AI".

## How it should sound

- **First person plural for a studio** ("we"), **first person singular for a founder-led brand** ("I"),
  **second person for the reader** ("you").
- **Concrete nouns, plain verbs.** Say what was done and why it helped, using only facts you have.
- **Confident, never salesy.** It's fine for a sentence to be simple.
- **Uneven rhythm.** A short sentence next to a longer one. Real writing isn't metronomic.
- **The client's register and quirks.** "We are addicted to Office Architecture" stays. Personality
  isn't the problem; filler is.

## Remove on sight

- Em dashes used for drama → a comma or two sentences. Aim for none in body text.
- "Not just X, but Y", "more than X, it's Y", "isn't simply X", "goes beyond", "we don't just…".
- Openers: "In today's…", "In the ever-evolving…", "Whether you're… or…", "When it comes to",
  "It's no secret", "Imagine…", "Let's dive in", "Look no further", "Welcome to".
- Praise words and filler (the C1 list in `tells-catalogue.md`). Keep one only if it's the literal point.
- Three abstract nouns in a row with no information.
- "By doing X, businesses can Y" repeated paragraph after paragraph.
- A tidy moral at the end of a paragraph ("…creating spaces that inspire for years to come"). Cut the clause.
- A rhetorical question followed straight away by its answer.
- Vague subjects ("businesses", "organisations", "modern workplaces") where "you", "your team" or "a client" fits.
- Exclamation marks outside real quotes.
- Fragment slogans and "Your X, reimagined" headlines.

## Hold fixed when editing

1. Headings, character for character (data files and anchors point at them).
2. Links (text and URL), image lines, HTML tags, table and list structure.
3. Paragraph count and order. Edit inside sentences.
4. Every fact: numbers, years, names, places, products, awards, standards. Add none.
5. Search phrases, word for word, in the paragraph where they are. Don't add more repetitions.
6. The file's spelling convention. Fix real typos.
7. Bold lead-ins.

Verify afterwards with a script that diffs structure, numbers and phrases against git.
Then run `tools/voice-lint.mjs` on the built pages.

## Don't

- Swap one cliché for another.
- Make the text chattier, add jokes or pad it.
- Invent anecdotes, examples or statistics to make it "feel human". Invented specifics are the worst
  tell of all, because they're false.

## Repeat-once lines

Some lines are strong once and stale twice. A founder line like "not because you paid us, because we care"
is said once on the whole site (in the founder's note); everywhere else, show it through what the client
gets. An illustration (a café on Maps) appears once. Repeated wording across pages is not proof.

## Headlines

- One idea, modest length (about 14 characters a line, balanced), sentence case.
- From the concept line and the client's words, not a formula.
- No colon headlines ("Design: Reimagined"), no question headlines, no puns unless the brand speaks that way.
