---
description: Start a new client site or redesign the U Scale way. Sets up the docs/ files from the templates and begins Phase 0 (study). Pass the client name and, if there is one, their current site URL.
argument-hint: <client name> [current site URL]
---

# New site: $ARGUMENTS

Load the `web-studio` skill and follow it. Then:

1. **Find the project.** Check memory and the working folder for existing work on this client. If there
   is any, continue it: read its docs and extend them, never start a fresh plan over an approved one.
2. **Set up `docs/`** in the project from this plugin's `templates/docs/`:
   - `study.md`, `research.md`, `DESIGN-SYSTEM.md`, `ROADMAP.md`, `MOTION.md`, `STATUS.md`
   - `CHECKLIST.md`, from `skills/web-studio/references/qa-checklist.md`
   - `blueprints/` (one file per page later, from `templates/docs/blueprint.md`)
   Fill in the client name and the date. Don't overwrite files that already exist.
3. **Phase 0, study:**
   - If a current site URL was given, capture it page by page at 1440×626 and 390×664 with the
     plugin's `tools/walk.mjs`.
   - List every URL, title, meta description and H1.
   - Read everything the client sent: zips, PDFs, WhatsApp exports, images, cards.
   - Fill `study.md`: the voice (five of their own sentences), the visitor table, the facts register
     (with sources and `confirmed` flags), and the culture check.
4. Report back briefly:
   - what you found
   - the gap this client could own
   - the questions only the client can answer
   - a time estimate for Phases 1–3

Don't write site code in this step. Design comes before code.
