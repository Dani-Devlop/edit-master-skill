# THUMB/POSTER CTR DESIGN RULES (PHASE 70 SK2 — registered, standing)

Applies to any thumbnail or OG-poster build (`components/mcp-photocraft/` fallback +
`components/og-poster-frame/`). Source of truth: thumb-ctr-design rules; every metric is
MEASURED on the rendered pixels (never claimed from intent) and recorded in a manifest.

## Hard rules (assert each)
1. **Face >= 30% of frame area** — detector-box face area / frame area. Crop a 9:16 window
   around the face so `fw*fh / (cw*ch) >= 0.30` (with 0.305 build target for rounding safety).
   Beware: a "breathing room" floor wider than ~1.37x the box silently breaks the rule.
2. **Eyes visible/open AND never covered by text** — eye detector on the poster crop +
   geometric check: every detected eye box must end BELOW the text plate bottom edge.
3. **Hook <= 3 words** — transcript/card-derived honest hook (no invented claims).
4. **Text contrast >= 4.5:1** — WCAG relative-luminance ratio measured INSIDE the plate box
   (text pixels > 0.85 lum vs plate bg < 0.06 lum). Dark near-opaque plate + white text
   measures ~19:1.
5. **Margins >= 4%** — all text/badge elements inset >= 4% of width from the frame edges;
   the PLATE PADDING counts toward the margin budget (fit text to W - 2*(4%W + padding)).
6. **Brand accent** — single accent color on badge outline/underline/CTA (never a second hue).
7. **No clutter** — face + hook lockup + at most 1 badge = 3 visual elements max.
8. **PL9 auto-fit** — shrink the display font until every line fits the budget (never crop,
   never squeeze horizontally).

## Layout pattern (proven v70)
- Display font: **Anton** (OFL) for EN hooks; **Vazirmatn** for FA. License-log every font.
- Badge chip top-left at 4% margins (accent outline, dark fill).
- Hook plate in the upper zone; face below with eyes on display, mouth visible.
- Text sits ABOVE the face zone (eyes never behind the plate) — verified on decoded pixels.

## Evidence to ship
poster_manifest.json (all metrics), poster probe crops, and the poster sheet jpg with the
measured values printed on it.
