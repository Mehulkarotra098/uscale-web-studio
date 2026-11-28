# Starter kit

A starting point for every build: `tokens.css` (the design-system structure as CSS custom
properties) and `motion.js` (the M-series as one module, tested in full, calm and `?motion=full` modes).

These are a start, not a look. Rename the colour tokens in the brand's own language, set the faces,
and invent the G-series graphics for each client. A site built only from the kit would fail the
human-made test.

## tokens.css

- Colour tokens (example values), type scale with `clamp()`, a short-screen rule that sizes
  display type from the height too, spacing scale, grid, allowed ratios, and the signature radius.
- `.ln-mask` padding so line reveals never clip italics or descenders.
- 44px tap targets on touch screens, `.sr-only`, and visible focus.

## motion.js

```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initMotion } from './motion.js';
initMotion({ gsap, ScrollTrigger, SplitText, Lenis });
```

| `data-m` | Move |
|---|---|
| `lines` | M1 line reveal after fonts load; masks reverted on complete |
| `unveil` | M3 clip-path unveil with inner scale; waits for `img.decode()` |
| `rise` | M5 stagger rise of the children |
| `count` (`data-to`, `data-suffix`, `data-prefix`) | M6 count-up, kept in calm mode |
| `hairline` | M7 line draw |
| `stack` | M8 sticky stack: cards pin and the one underneath shrinks and dims (phones too) |
| `header` | M14: `is-solid` after 40px, `is-hidden` on the way down |
| `data-bg` / `data-fg` on a section | M11 background morph |

**Modes:**
- **full:** the default.
- **calm:** under `prefers-reduced-motion`. Fades, counts and colour stay; travel and smooth scroll go.
- **off:** only with `?motion=off`.

`?motion=full` forces full motion on review machines that have Windows animation effects off (stored
in localStorage); `?motion=auto` clears it.

Put `data-m` on a static wrapper, never on an element whose class a framework controls.

## demo/

`demo/index.html` exercises every move. Copy `gsap.min.js`, `ScrollTrigger.min.js` and
`SplitText.min.js` (from `gsap/dist`) and `lenis.min.js` (from `lenis/dist`) into `demo/vendor/`,
then serve the kit folder: `node ../tools/lib/serve.mjs .` and open `/demo/`.
