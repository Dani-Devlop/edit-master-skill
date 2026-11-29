# p41-car-render — cinematic car/product b-roll (PHASE 41)

Additive render path for the **cinematic car reel** genre (Porsche 911 GT3
proof-of-work master `sha256:f762af987f0e7e03`). Built on the proven recipe
(`docs/PROVEN_RECIPE.md`) + the banked `components/adopted/video-shotcraft`
shot grammar + histmap helpers (smootherstep easing, spring_pop, soft shadows).

## Files
- `src/Root41.tsx` — full composition: native-cut beat grid, per-shot 2.5D
  camera (ease-out), whip-blur cut transitions, kinetic lockups, leader-line
  spec chips (VERIFIED specs only), rpm odometer, tape, loop-hold outro.
- `src/theme.ts` — shared design system (popScale / smootherstep / softShadow).
- `package.json` `tsconfig.json` `remotion.config.ts` — Remotion 4.0.547.

## Required public assets (NOT committed; user supplies per project)
- `public/media/car.mp4` — source b-roll (engine audio kept, no speech -> no karaoke)
- `public/media/car_f0.jpg` — first-frame freeze (loop-hold outro)
- `public/fonts/` Inter / Montserrat / Archivo Black / Space Mono (Google Fonts, OFL)
- `public/sfx/` whoosh / impact / tick / riser / pop / click (Mixkit/Pixabay, license-logged)
- `public/noise.png` — film grain tile

## Genre rules locked by the v41 master (measured)
- Native cut grid IS the beat grid; whip-in blur (3f) on every cut.
- ONE accent = red (caliper/taillight anchor); text white/ink with soft shadows.
- Spec callouts ship ONLY web-verified figures (Porsche.com: 4.0L NA flat-6,
  9,000 rpm, 0-100 3.4s, 318 km/h; hp omitted as generation-ambiguous).
- Grade: natural sunset (saturate 1.05 / contrast 1.03 / brightness 1.04) +
  grain 0.10 overlay + warm halation screen + vignette 0.36.
- Ending: frozen first frame + wordmark loop-hold (measured luma 102 vs 8.7
  fade-out it replaces) — the source's own fade-out is counteracted.
- Loudness measured on final AAC: I=-14.0 LUFS / TP=-3.4 dBFS.
