---
description: Check a site, page or copy draft for anything that reads as template-built or machine-made (look, motion, words, code), then propose or apply fixes in the client's voice.
argument-hint: <dist folder, URL, or a .md/.txt copy draft> [fix]
---

# Human-made check: $ARGUMENTS

Load the `human-made` skill.

1. **Copy draft** (.md, .mdx or .txt): run the plugin's `tools/voice-lint.mjs <file> -v`.
   **Site or page:** run `tools/ai-tells.mjs <target>` and `tools/voice-lint.mjs <target> -v`.
2. Look at the pages yourself for the tells the scripts can't see (catalogue V15–V18 and the M motion tells):
   - the generic section sequence
   - generated-looking people
   - uniform fade-ups
3. For every finding, look up its ID in `skills/human-made/references/tells-catalogue.md` and write
   the fix that fits **this** client: their material, their concept line, their words. Check the
   project's DESIGN-SYSTEM.md first; a finding with a written brand reason can stay.
4. If the arguments include "fix":
   - Apply copy fixes under the rules in `references/voice.md`: headings, links, facts, numbers and
     search phrases held exactly; no invented specifics.
   - Re-run both checks.
   - For design-level findings, show one frame of the proposed change before rebuilding anything.
5. Report:
   - the score before and after
   - what changed
   - what was kept on purpose, and why
