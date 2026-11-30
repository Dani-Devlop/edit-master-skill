# p46-render — v46 VOLT BOTTOM-FILL (PHASE 46)

Remotion 4.0.547 local. Base: `components/p45-render/` (v45 platform-safe polish).

## What PHASE 46 changed (only master frames 451-651 and 979-1176)

- **BF2 live bottom fill**: both white-grid listicle scenes get a LIVE waist-up speaker
  cutout (per-frame rembg `isnet-general-use` mattes + alpha-levels, largest-component,
  face-anchored debris guard) anchored bottom-right inside the safe column
  x14.5-85.5% / y62-89.5%; head never above y62% (zone-clamped in geometry; breathing
  max scale 1.05 grows up/left from the bottom-right anchor so it cannot cross the line).
- Contact shadow baked per frame via PIL `alpha_composite` (gotcha#2); bottom alpha fade
  grounds the waist cut; spring_pop entrance + 1.0->1.02 breathing (period 3.2s).
- **"FROM THE EDIT DESK"** moved off the halftone panel (grey floating mono deleted)
  onto a volt chip beside the cutout, inside the BF fill band, clear of the face region.
- **BF4 void rule**: fill band y65-89.5% carries a fill element EVERY frame; canvas-scene
  empty ratio <= 0.10 (was 0.20) — extended halftone panel (x250-677, y588-805) + left
  gutter sliver + taller header strip (h 113) close the safe-column voids.
- Mini footage card, rows, stagger, tape, hook/caption/punch/pills/outro: unchanged (v45).

## Pipeline

1. `scripts/p46_build_cutouts.py l1 l2` — source frames (master-66 offset) -> per-frame
   mattes -> `public/media/cut_l1|cut_l2/f<masterFrame>.png` (canvas 590x883/884).
2. `scripts/p46_gen_geometry.py` — layouts/volt_layout.json (phase 46) + measured face +
   cutout_meta -> volt_geometry.json (component + auditor single source of truth).
3. `npx remotion render VoltReel46 out/seg_451_651.mp4 --frames=451-651 --props '{"target":"ig"}'`
   (same for 979-1176) — segment renders only; rest of master is passthrough.
4. `scripts/p46_splice.py` — v44 method: 5-part trim+concat (split=3 + fps=30, crf18),
   audio = v45 master stream copy. **I=-14.3 LUFS / TP=-1.6 dBFS identical.**
5. `scripts/p46_assert_layout.py` — 16 checks (13 v45 + BF-band/BF-zone/BF-label/BF-empty),
   evidence crops + safe-zone overlay proof + guard pairs [v45|v46].

## Assert (v46, ig master)

16/16 PASS — keep-out volt-free (top + deep-bottom y>=89.5%), BF band filled every frame
(min 12.7k px vs 2k threshold), cutout in zone (head top >= y62% at max scale), label
clear of cutout face, face zero-overlap (140 faces, area-based card-content exemption),
caption/hook/e3/e5/w3 + pacing unchanged, empty 0.0555 / 0.0450 <= 0.10.
