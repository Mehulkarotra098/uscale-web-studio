# Copy and truth

The writing rules (the words, the rhythm, the tells) are in the `human-made` skill. This file is
about **whose words** and **what may be said**.

## Whose voice

- Learn the voice from the client's own site and messages before writing a line. Copy five
  characteristic sentences into `docs/study.md` and write to that register.
  - **A heritage décor brand:** formal and reverent. Heritage leads; selling is present but quiet.
  - **An architecture studio:** plain, proud, practical. Keep the principal's own odd, proud lines.
  - **A comedy and UGC creator:** playful, shelf titles in her own Hinglish.
  - **uscale.in:** first person singular (the founder) and "you": transparent on cost, caring, "Be found. Be chosen."
- A studio speaks as "we"; a founder-led brand as "I"; the reader is "you".
- Personality is not the problem; filler is. Keep the client's quirks.

## What may be said

- **Never invent:** facts, numbers, testimonials, ratings, reviews, clients, awards, team size, team
  names, quotes, props, teachings, history. "Small studio" is a size claim too.
- Quote people only from a source (one client's old blog had invented a teacher's sayings).
- Unconfirmed facts live in a facts file with `confirmed: false` and are blocked from the production build.
- No promises of results ("Best career", "reply the same day", "rank #1").
- No "world-class", "best", "cheapest", "No. 1" in our own claims. Show proof beside a claim instead.
- Compare working models (builder vs freelancer vs agency), never named competitors.
- Testimonials: approved quotes only, with the real name and role; a photo when the client gives one.
- Spell names and titles exactly as the client does (a deliberate double letter in a brand name; "Reiki Teacher",
  never an inflated "Reiki Master Teacher"). One name for one method (Chaldean).

## Read it as a lay reader

Before shipping, dump all visible text (one line per block, de-duplicated) and read it as a visitor would:
- Does every label say what it is where it sits ("Total" under a number)?
- Any jargon a visitor won't know (compound number, master number)? Remove it.
- Any line that reads negatively about the visitor, or judges them? Remove it.
- Any stale price or date? Any sentence starting with a digit? Fix it.
- History in the past tense. Capitals on proper nouns and service names.

## Prices and selling

- Prices sit where pieces or services are listed, set small and quiet, unless selling is the brand's lead.
- "Fee on request" is a quiet label, not a button.
- Facts and prices come from one data file, so pages and decks can't drift from each other.

## Search phrases

- Keep the phrases people search for, word for word, in the paragraph where they already are. Don't
  add extra repetitions. When editing copy, hold every heading, link, number, name and search phrase
  fixed, and verify with a script afterwards (diff structure, numbers and phrases against git).
