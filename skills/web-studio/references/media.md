# Images, photos, cut-outs and metadata

## Quality is never traded

- Never lower image quality. AVIF + WebP from the **originals**, at the right `sizes`. When the
  project says so (heritage pieces, full-size fashion views), serve byte-identical originals.
- Never show an image above its natural width ÷ 1.5 at the device's pixel ratio. Never upscale.
- Renders and graphics at 3×, with a 2400px retina version.
- A WebP at the same quality can come out **bigger** than the client's JPEG. Measure, and keep the smaller.
- Images load ahead of the visitor and fade in. On slow connections, alt text must never be what shows.
- Ask clients to send photos as WhatsApp **Documents**, not photos: the photo route compresses them.

## Real photos only

- The client's own photos first: their film in the hero, their buildings, their people, their products.
- When a mockup or sample needs a picture, use a **real web photo** (Pexels licence, or Openverse CC0),
  picked from a numbered contact sheet by eye, cropped for 2× screens, and credited in metadata. Never
  drawn stand-ins, emoji, clip art or CSS-drawn products: "cards drawn in CSS read as fake".
- Avoid photos showing a real brand's product, or anything that implies a person endorses us.
- **Never stock photos for the client's own work, team or results.** Generated people read as
  generated ("models look AI"). Use the real person or no person.
- Images with text baked in (before/after labels) are shown whole, never cropped.
- Watch look-alike file names: a wrong cover once shipped because two files were named nearly the same.

## People

- Never crop a face (no eye slits), never put words or graphics over a face.
- Size portraits from height (svh) so the head never crops.
- In video and reels: the person is in front, and graphics sit behind them via a video matte.
- Team photos in one tone, larger, no hover effects on people.
- Founder sections use only the founder's own portrait.
- **Cut-outs:**
  - People: Robust Video Matting (the ONNX model, run locally). Use the photo's own pixels where alpha is solid and the matte colour only at soft edges.
  - Products and garments: BiRefNet, one picture per process with the ONNX memory arena off, or it runs out of RAM.
  - Encode AVIF 4:4:4 at q82.
- When a set-piece needs props from real footage, check the footage frame by frame. Never invent props.

## Rights metadata on every published image

Every image we publish, in every size and format, carries EXIF and XMP rights fields:
- **EXIF (ASCII):** ImageDescription, Artist, Copyright.
- **XMP:**
  - `dc:title`, `dc:description`, `dc:creator`, `dc:rights`
  - `xmpRights:Marked` and `WebStatement` (the site's image-licence page)
  - `plus:Licensor` with LicensorURL
  - `photoshop:Credit`, City and Country
  - `Iptc4xmpCore:AltTextAccessibility`
  - `Iptc4xmpExt:DigitalSourceType`, which must be **honest**: `digitalCapture` for photos, `algorithmicMedia` for graphics rendered in code, `trainedAlgorithmicMedia` for model-generated images, `compositeWithTrainedAlgorithmicMedia` for mockups around them.
- The rights holder is the client for client sites ("© 2026 <Client name>") and U Scale for our own. Ask when unsure.
- The page's JSON-LD ImageObject carries license, acquireLicensePage, creditText, copyrightNotice and creator.
- Write them with exiftool or a small script (Pillow/piexif for EXIF, an XMP packet for the rest).

## Share images and icons

- OG image per page at 1200×630 with the real logo; the key subject in the **middle square** (WhatsApp crops to it).
- Favicon from the real artwork (48/96/192 + Apple touch), filling Google's round icon.

## Video files

See `motion-3d-video.md` § Video. In short: stream-copy cuts of the originals, HEVC with an H.264
fallback, one download line, teaser loops.
