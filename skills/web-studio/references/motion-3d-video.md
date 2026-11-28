# Motion, 3D, video, stack and performance

Starter code for the M-series, the motion override and SplitText cleanup: `kit/motion.js`.

## What "wow" in motion means

From a creator-portfolio review ("edited films you scroll through"):
- one idea, done with restraint
- beats that fire on a scroll threshold and **play in real time**, while scroll only moves the camera
- one focal subject at scale per frame
- a few signature transitions instead of many tricks

Decorating a page with animation is not enough. And the reverse is just as bad: cutting motion is
the most-repeated complaint ("you removed all the dynamicness"). Never remove, shorten or simplify
motion, live 3D or a model's parts to save time, tokens or bytes. Speed comes from how things run.

**The generated-motion signature** (avoid it):
- every element fading up 20–30px with the same duration and stagger
- tilt-on-hover cards
- a cursor blob on every page
- a typewriter headline
- a spinning gradient border
- marquees with no reason

Motion should be authored per section from the concept line, with different moves for different jobs.

## Stack

| Need | Tool | Settings |
|---|---|---|
| Site | Astro (static, components, `trailingSlash: 'always'`), Next.js when there's a backend, or hand-coded static HTML for small sites | |
| Smooth scroll | Lenis | `lerp: 0.085`, desktop only, drives ScrollTrigger, stopped while menu/lightbox open |
| Scroll animation | GSAP + ScrollTrigger | One `gsap.matchMedia()` tree (desktop, tablet, phone, reduced). `ScrollTrigger.config({ ignoreMobileResize: true })` |
| Text | SplitText | `type:'lines,words'`, `mask:'lines'`, **revert after the reveal** |
| Layout morphs | Flip | Filters, accordions, menu, logo into header |
| 3D | Three.js | One shared renderer per page, RoomEnvironment light, ACES tone mapping, soft contact shadows |
| Image shaders | OGL | One shared canvas per page |
| Lightbox | PhotoSwipe | |
| Page transitions | Custom curtain | Not a framework router, which re-inits ScrollTrigger badly |

Global defaults: `gsap.defaults({ ease: 'expo.out', duration: 1.1 })`.

## Motion library (M-series): name once, use everywhere

| ID | Move | Spec |
|---|---|---|
| M1 | Line reveal | Lines in masks, `yPercent 110 → 0`, 1.1s, stagger 0.08. **Masks padded (negative margin) and reverted on complete**, or serif italics and descenders get clipped |
| M2 | Word-fill statement | Words 18% → 100% opacity, scrubbed. One per page |
| M3 | Image unveil | `clip-path: inset(10% round 12px) → inset(0)` 1.3s, inner `scale 1.2 → 1` 1.6s; `img.decode()` first |
| M4 | Parallax depth | Inner `yPercent -8 → 8` scrubbed; collages at 0.6×/1×/1.4×. **Never on hero art** |
| M5 | Stagger rise | `ScrollTrigger.batch`, fade + 32px rise, stagger 0.06 |
| M6 | Count-up | 1.6s, tabular figures, starts at 60% visible, always with its picture |
| M7 | Hairline draw | `scaleX 0 → 1`, 1.2s |
| M8 | Sticky stack | Previous card scales to 0.92 and dims to 60% as the next slides over (phones too) |
| M9 | Pinned rail | Desktop only: a pinned row driven by vertical scroll. Title travels with the row and fades, never slides under the header |
| M10 | Velocity marquee | Real client logos only; speed and skew follow scroll velocity |
| M11 | Background morph | Body background tweens light ↔ dark over 25% of a screen |
| M12 | Magnetic CTA | Primary CTAs only: strength 0.25, max 12px |
| M13 | Context cursor | Desktop: a dot plus a lagging ring with states (View, Play, Drag). Visible on every background |
| M14 | Header | Transparent → solid after 40px; hides down, returns up |
| M15 | Curtain transition | A panel rises 0.55s, page navigates, panel continues 0.6s |
| M16 | Entrance | Brand mark draws, real progress, 1.2–2.2s, skippable, logo flies into header |
| M17 | Reading progress | 2px accent bar under the header on posts |
| M18 | Hover set | Image 1.04 over 1.2s, underline draws 0.45s, arrow +6px, card lifts 4px |
| M19 | Accordion | Height 0.5s |
| M20 | Flip filter | 0.7s |
| M21 | Grain | 3–4% static noise, **only when the brand wants texture**. Default is flat |

## Graphics library (G-series): invent per client

Every graphic is original, from the client's story and material. Each section gets a distinct one.
Graphics need **detail and depth** (layers, light, secondary motion) or they "look lame".

The range to aim for:
- **An architecture studio:**
  - a signature model that assembles and explodes into layers
  - a parametric facade
  - a drawing-to-reality slider
  - a 2.5D plan lift
  - liquid image reveals and an SVG process line
  - explanatory diagrams, a globe of every city, 3D books, number graphics
  - drawn step-by-step form evolutions
- **A heritage décor brand:** a lit niche with rotating pieces, dust motes, words that light up, a kolam that draws itself.
- **A comedy and UGC creator:**
  - a 3D film ribbon of her reels behind her name
  - NAME × brand lock-up cards, then the reel, then a film-credits roll
  - a Mumbai strip, a chat, a ticket
- **A numerology studio:** a name-number story with both spellings stacked, a yantra, guides as a timeline and a teacher tree.
- **uscale.in:**
  - a realistic front-facing phone that cycles screens
  - a real-looking WhatsApp chat
  - drawn SVG maps with depth (raised land, cased rails, haloed pins, moving trains)
  - a 3D price ladder

Each graphic gets a poster image, a fallback, and its own `/dev/` test page.

## 3D rules

- **3D in the hero; sections are 2D motion graphics with depth** (lifted surfaces with top light and
  an edge, drop shadows). No tilted-3D cards or mouse-turn on section graphics. Phones face front.
- One WebGL context per page, created lazily within a screen of view, paused off screen, disposed on leave.
- Models whole and framed at every size (auto-frame from the bounding sphere), break into parts on
  scroll, grab-and-rotate by touch on phones, one model on screen at a time on phones.
- Full quality: DPR up to 2.5 on phones and 2 elsewhere, shadows on. Automatic quality drops are a
  safety net only, with a 1.5 floor.
- **Warm shaders up front** (`compileAsync` with everything visible, children included). A compile
  mid-scroll is a visible stall.
- No transmission materials unless essential: they force a second full render. A custom lens shader
  looks better and costs less (a water-drop lens).
- Check triangle winding when a material looks muddy: inverted winding shows back faces.
- On light themes, set the bloom threshold above lit white surfaces, or everything glows.
- Never reuse one model across service pages, and never use model stills as tile images.
- Test on the **real graphics chip** (ANGLE d3d11 on Windows, often an integrated GPU); a software renderer once hid a 23 fps scene.
- Path-traced stills (three-gpu-pathtracer) for product shots: `alpha:false`, minutes per image on a laptop GPU.

## Reduced motion and review machines

- Windows "Animation effects: Off" sets `prefers-reduced-motion`. One reviewer's PC had it off and
  saw "no motion at all anywhere". Add `?motion=full` (stored in localStorage) and `?motion=auto` (clears it).
- Reduced mode is **calm, not off**:
  - **keep:** fades, colour changes, hovers, count-ups, scrubs, reveals, videos, draggable 3D (no auto-rotate)
  - **drop:** Lenis, parallax, long pins, text travel, flash frames, marquee speed
- Static fallbacks only behind `?motion=off`.

## Video

From a creator portfolio, where reels "didn't load after 20–30 s":
- **One download line.** The reel being played claims the network; other half-loaded reels are detached;
  the next prefetches only after the current is fully in.
- Start a clip once the measured rate says it can play through. Don't wait for the whole file (posters
  sat forever), and don't play while still arriving (it plays in "slow motion").
- Never gate playback on the network without an escape: a paused video's download gets suspended by the
  browser (networkState 1), and waiting on it hangs forever.
- At most 2 playing at once; at most 3 decoders on phones.
- Short teaser loops, starting when the reader pauses on them (or on hover for desktop cards).
- One controller per reel; sections that own their reels opt out of the global player.
- A scene stops its video only once its stage is off screen, not when its pin ends.
- **Quality:**
  - Stream-copy cuts of the originals (`-c copy` from a keyframe) beat re-encoding.
  - HEVC (x265 CRF 22 slow) beats x264 CRF 20 on VMAF at about 30% fewer bytes. Give iPhone an H.264 fallback, and check VP9 with `canPlayType`.
- Target under 15–25 MB per full scroll.
- Test on a throttled real network (CDP `emulateNetworkConditions`) against the live preview.

## Performance (speed never comes from cutting motion or quality)

- Animate only `transform`, `opacity`, `clip-path`. Never `filter`, shadow blur, `backdrop-filter`
  over a live canvas, or layout properties. Never animate a CSS variable on a big subtree per frame.
- Create every ScrollTrigger pin at load, never lazily after a dynamic import (it shifts everything below).
  Do a single refresh after fonts load.
- First-load JS ≤ 100 KB gzip; Three.js only on pages with 3D (a trimmed build was 135 KB gzip).
- Per-page CSS: inline only the rules a page uses when one stylesheet is large and render-blocking.
- LCP < 2.5s, CLS < 0.05, INP < 200ms, 60 fps desktop, 50+ fps on a mid phone (profile at 4× CPU throttle).
- GSAP gotchas:
  - Never use `clearProps: 'all'` on elements with inline styles.
  - Scale an inner element (GSAP absorbs CSS `scale`).
  - Never let a reveal script add classes to an element whose className a framework (React) controls: the re-render drops the class and the block goes blank. Reveal a static wrapper.
- Astro puts each component's `<script>` right after its markup, so sibling selectors like `.a + .a` silently fail.
- Use one clock (the GSAP ticker) for anything time-based.
- A sticky row needs its extra scroll space inside its own parent (an `::after` spacer).
