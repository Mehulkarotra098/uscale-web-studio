# Web Studio

The method U Scale uses to design and build websites that look and move like the work of a senior
studio, and that nobody could mistake for a template or machine output. Every rule in it came from a
real project round: what a client approved, what they rejected, and why.

It's packaged as a Claude Code plugin (and readable as a plain playbook): three skills, four commands, a reviewer, project templates, a
motion starter kit, and seven QA tools that run in a real browser.

## What's inside

| Part | What it does |
|---|---|
| `skills/web-studio` | The whole method: study → research → concept → design system → section craft → motion, 3D and video → phone first at every size → copy and truth → media → SEO and launch → QA → feedback. With case files from real projects |
| `skills/human-made` | How generated work gives itself away (look, motion, words, code), what to do instead, and what makes work read as authored |
| `skills/site-qa` | The gate before anyone sees a site: which check to run for which complaint, the targets, and how to report |
| `commands/` | `/new-site`, `/site-gate`, `/human-check`, `/feedback-round` |
| `agents/design-critic` | An independent jury-level review, scored for phone and desktop (only when asked) |
| `templates/docs/` | study, research, design system, motion, roadmap, status and page blueprint files |
| `kit/` | `tokens.css` and `motion.js` (line reveals that never clip, unveils, count-ups, sticky stacks, header, background morph, calm mode, `?motion=full`) |
| `tools/` | The QA tools (below) |

## The tools

They take a live URL or a built folder (`dist/`), which they serve locally.

```
node tools/gate.mjs dist --full        # everything below, one summary
node tools/matrix.mjs dist             # 17 screen sizes incl. short laptop windows: overflow, overlaps, tiny text, under-header, blurry images
node tools/phone-audit.mjs dist        # 4 phones: tap targets, swipe rows, tiny text, two 3D models at once
node tools/walk.mjs dist --page /      # scrolls like a visitor on the real GPU: frames, fps, stalled video, blocks that never appear
node tools/ai-tells.mjs dist           # human-made score /100: generated-looking design, copy and code
node tools/voice-lint.mjs dist -v      # copy that reads as machine-written, per page (also works on .md drafts)
```

Needs Node 20+ and Playwright (`npm i -D playwright && npx playwright install chromium`).
`node tools/test/self-test.mjs` checks every tool against a page with 27 planted problems.
More in [tools/README.md](tools/README.md).

## Install as a plugin

```
/plugin marketplace add Mehulkarotra098/uscale-web-studio
/plugin install web-studio@uscale
```

Then `/new-site "Client name" https://their-current-site.com` to start, `/site-gate dist full` before
showing anything, and `/human-check dist` whenever something "looks AI".

Or clone it and add the local folder: `/plugin marketplace add ./uscale-web-studio`.

You can also skip the plugin and read the skills as a playbook. Start with
`skills/web-studio/SKILL.md`.

## The bar, in one paragraph

Every page at showcase level, legal pages included. One idea per screen, from a concept line built on
the client's own material. Every number gets a picture; every image is composed; every section has a
surface, a subject and content. Motion is never cut to save time. It holds at any width and height,
phone first. The copy is in the client's voice, with nothing invented. And nothing is shown until the
gate passes and every frame has been looked at by eye.

## License

MIT. Use it, copy it, adapt it.

Made by [U Scale](https://uscale.in).
