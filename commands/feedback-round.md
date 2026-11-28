---
description: Work through a round of client or owner feedback (usually screenshots) the U Scale way. Read what each note really means, fix the pattern on every page, re-run the gate, and report briefly.
argument-hint: [notes, or leave empty and paste screenshots]
---

# Feedback round: $ARGUMENTS

Load the `web-studio` skill, especially `references/feedback.md`.

1. **List every point** from the message and the screenshots, in their words. Use the
   reading-the-client table to turn each into what it means ("not dynamic" = motion missing or cut;
   "very raw" = finish).
2. **Scope:** change only what was named. Approved sections stay byte for byte. If a point asks for a
   big visual change, make one frame or option first and show it before rebuilding.
3. For each point, find **every page and size where the same pattern appears** and fix all of them.
   If motion was lost, restore it from git before anything else.
4. Re-run the gate (`site-gate`) on everything touched, and look at the frames.
5. If a point is a new standing rule (it would apply to future sites too):
   - add it to project memory
   - add it to this plugin's `skills/web-studio/references/feedback.md`, with the date and context
6. Report in a few lines:
   - each point → what was done (with the page list)
   - the review link
   - anything you read differently from how it was written, marked as your reading
