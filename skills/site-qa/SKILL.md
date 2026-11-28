---
name: site-qa
description: The QA gate for websites before anyone sees them. Runs the size matrix (17 real screen sizes including short laptop windows), the phone audit, the motion walk on the real graphics chip, the human-made score and the copy check, then a review by eye of every contact sheet, with evidence for every checklist line. Use before showing or handing over any site or page, after a feedback round, when the owner reports "breaking", "overlapping", "alignment", "slow", "no motion" or "videos not loading", or when asked to check a site at every screen size.
---

# Site QA gate

Nothing is shown until the gate passes **and** every frame has been looked at by eye. Passing
scripts have missed a collapsed footer, a wrong cover from look-alike file names, and alignment the
owner spotted in seconds. The scripts find candidates; your eyes decide.

Tools: this plugin's `tools/` folder (guide in `tools/README.md`).
Pass a **built folder** (it's served locally), not the live site: test loads on the live domain
inflate analytics.

## 1. Run the gate

```
node tools/gate.mjs dist                 # copy, human-made, phone, quick size matrix
node tools/gate.mjs dist --full          # + all 17 sizes + motion walk + reduced motion
```

On Git Bash use Windows paths (`D:/proj/dist`) and `MSYS_NO_PATHCONV=1`.

Individual checks when fixing one thing:

| Problem reported | Run |
|---|---|
| "breaking", "overlap", "alignment", "cut off" | `matrix.mjs dist --pages /x/` (all 17 sizes), then the sheets |
| Phone looks wrong, slider, small buttons | `phone-audit.mjs dist --pages /x/` |
| "no motion", "not dynamic" | `walk.mjs dist --page /x/` and again with `--reduced`; check `?motion=full` |
| "slow", "laggy" | `walk.mjs dist --page /x/` on the real chip; frame rate per stretch; `--lowmem --video` |
| "videos don't load" | `walk.mjs <live preview url> --page /x/`: stalled videos and MB per scroll; then a throttled-network run |
| "looks AI", "template" | `ai-tells.mjs dist` and `voice-lint.mjs dist -v` |
| A block is blank | `walk.mjs`: the "still hidden" list (reveals that never fired) |

## 2. Look at everything

- Every `_sheet-*.png` at full size: first screens at every size, and walk frames.
- Every page's walk at 1440×626 and 390×664, frame by frame. Collisions during motion only show here.
- States: menu open, dropdowns, forms filled, errors, success, cart, booking steps, lightbox.
- Side by side with the old site (screenshot pairs in `qa/compare/`).
- The 3D on the real chip; one model on screen at a time on phones.

## 3. Tick the checklist with evidence

`docs/CHECKLIST.md` (from `skills/web-studio/references/qa-checklist.md`). Every tick gets a path
to a report or screenshot, or a measured number. No evidence, no tick.

## 4. Fix the pattern, not the instance

When something fails on one page, search for the same component or pattern on every page and fix it
there too. Re-run the gate on the whole site, not just the page you fixed.

## 5. Report honestly

Short: what passed (with numbers), what was fixed, what's still open, and on whom. If something
failed or was skipped, say so with the output. Send a phone recording or GIF when motion changed.

## Targets

| Check | Target |
|---|---|
| Size matrix | 0 fails at 17 sizes |
| Phone audit | 0 fails at 4 phones; no swipe rows |
| Human-made score | 90+, each remaining finding justified |
| Copy | ≤ 4 tells per 1000 words per page; no em dashes in body copy |
| Frame rate | 60 fps desktop on the real chip; 50+ fps on a mid phone (4× CPU throttle) |
| Weight | first-load JS ≤ 100 KB gzip; ≤ 15–25 MB per full scroll with video |
| Web vitals | LCP < 2.5s, CLS < 0.05, INP < 200ms |
| SEO | Lighthouse SEO 100; every old URL works |
| Accessibility | WCAG 2.2 AA; contrast 4.5:1; keyboard complete |

## Machine notes

- Test on the real graphics chip (on Windows, ANGLE d3d11; `walk.mjs` does this). Software rendering hides slow scenes.
- Test windows stay off screen (`--window-position=-3200,0`), or they pick up the owner's own mouse wheel.
- On a 16 GB machine, run one heavy job at a time. Long background runs can be killed for low memory, so run uploads and big renders in the foreground.
- Local Lighthouse runs on Windows can be noisy (font handling); use PageSpeed Insights after deploy for speed numbers.
