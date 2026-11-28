# Phone first, and every screen size

## Any size, any device

"Size should not be an issue; the site should look perfect on any screen or size." Tests at 1440×900
once missed breakages the owner saw at once on his own laptop (a window of about 1440×626):
- the header covering pinned content
- a hero stat row below the fold
- overlapping prize plaques
- a hero film strip cut off at 1600px on 1920 monitors

**The size matrix** (`tools/matrix.mjs`, all 17 by default):

| Group | Sizes |
|---|---|
| Laptops, including short windows | 1440×626, 1280×620, 1366×640, 1536×730, 1600×700 |
| Wide and short | 1920×600 |
| Desktops | 1920×950, 1920×1080, 1280×720, 2560×1300 |
| Tablets | 1024×700, 900×640, 768×1000 |
| Phones | 430×800, 390×664, 360×600, 320×540 |

How to hold up at all of them:
- Size from **both** sides: `min(…vw, …vh)`, never vh alone or vw alone. Layouts that stack must fit
  the height left under the header.
- Measure with the real DOM (a slot element), not vh maths.
- Re-measure on `document.fonts.ready` and with a ResizeObserver: stale measurements taken before the
  webfont arrived broke a whole strip.
- Container units (`cqi`) so words always fit their box.
- One left edge on every screen: header and content share the gutter.
- Full-bleed graphics span 100vw even inside a content column.
- Crossing the phone/desktop breakpoint by resizing reloads at the same scroll point.
- On 16:9 desktops the slide or hero canvas is narrowest, so always test 1920×1080 and 1280×720 too.

## Phone first, at desktop's level

- Design for the space a phone **really shows**: about 390×620 and 360×560 after the header. 844px
  is the full screen, but iOS Safari and Instagram's in-app browser show only about 600–660px.
  Test pages opened from Instagram on real phones.
- **Cut between full-screen title cards and full-bleed media**; never stack small type above a small image.
- "Shorter, not smaller": cut repetition and long pins, don't shrink type.
- Home ≤ 16 screens on a phone.
- `100svh` for heroes (never `100vh`), safe areas respected, `theme-color` follows the section under the header.

## No sliders on phones (23 Nov 2026)

"The project cards, review cards and process steps were getting a slide board instead of sticking until
all are viewed." On a phone people skip a sideways slider and never see most of its cards.
- Card sequences **pin and stack**: each card sticks near the top and the next slides over it.
  If a card is taller than the screen, fall back to a plain list.
- Chips and tabs **wrap** into equal columns or full-width rows.
- Long link lists fold behind one button.
- Desktop pinned galleries are fine: they "stick".
- Story beats (brands, prizes): native snap points with `scroll-snap-stop: always`, one flick = one beat.
- `tools/phone-audit.mjs` flags every sideways swipe row.

## Phone essentials

- Tap targets 44px+ (inline text links exempt). Text never under 11.5px.
- Nothing hover-only.
- One 3D model on screen at a time, grabbable by touch.
- A sticky Call · WhatsApp · Enquire bar after the first screen; nothing stuck under it at the page end.
- Words never over a face on any phone height: size the portrait from the space above the words
  (a flex box that fills the remaining height, the image at a % of it).
- Native momentum scroll; no scroll-jacking; Lenis off on touch.
- Primary actions within thumb reach.

## The phone audit before handover

1. `tools/phone-audit.mjs <dist>` at 360×640, 375×667, 390×844 and 430×932.
2. `tools/walk.mjs <dist> --sizes 375x667` on every key page, and look at each frame.
3. Capture states: menu open, cart or booking open, filled forms, errors, success.
4. Send a phone GIF or video of the motion when you report, so the owner sees it moving.
