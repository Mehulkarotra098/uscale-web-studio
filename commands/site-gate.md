---
description: Run the full QA gate on a built site (sizes, phone, motion, human-made score, copy), review every frame by eye, and report with evidence. Pass the built folder or a preview URL; add "full" for all sizes and the motion walk.
argument-hint: <dist folder or preview URL> [full]
---

# QA gate: $ARGUMENTS

Load the `site-qa` skill and follow it.

1. Work out the target from the arguments. Prefer the built folder over a live URL: it avoids
   counting test visits in analytics. Build first if the folder is stale.
2. Run the plugin's `tools/gate.mjs <target>`, adding `--full` if the arguments include "full".
   On Git Bash, use Windows-style paths and `MSYS_NO_PATHCONV=1`.
3. Open every contact sheet and walk frame it produced and look at them at full size. Note anything the
   scripts missed: alignment, wrong images, awkward crops, collisions during motion, empty screens.
4. For each failure, find the same pattern on other pages before fixing. Ask before fixing if this
   run was only meant as a check.
5. Report in a few lines:
   - the numbers (matrix fails, phone fails, human-made score, copy tells, fps)
   - what you saw by eye
   - what's fixed and what's open
   - the path to `GATE.md`
