# p69-render — PHASE 69 PRO EDIT SUITE v2 (v69 tech-demo)

Render-source mirror of the v69 layer stack. Registered per the repo convention
(components/<phase>-render/); the working project lives in `scripts/p66/r66` of the session
workspace (Remotion 4.0.547 local = ONLY render engine).

## Files
- `Event69.tsx` — v69 composition = v68 + MO1 true directional motion blur (velocity-proportional,
  180°-shutter equiv, F22/whip windows only; static text/face-at-rest keep-out) + TX1 text-anim
  library entrances (elastic mind-map center node, bounce end-card final glyph) + kinetic
  beat-snap (kin69.json). Exports `makeEvent69(edl)`.
- `Root66.tsx` — registration: Event66A + Event68A stay UNTOUCHED (no-regress guard
  [v66|v68|v69]) + Event69A + FAProbe69 (TX2 evidence still, not part of the master).
- `textanim.tsx` — TX1 TEXT-ANIM LIBRARY (fade/slide/bounce/elastic/typewriter), genre-guarded
  (K3 caps: scale<=1.2, rotate<=5deg; K4: new anims only tech-demo/volt-brand/event-interview;
  max 2 new usages/video; karaoke captions untouched).
- `rtl69.tsx` — TX2 FA/EN support: Vazirmatn font-face, RTL style, ZWNJ constant, PL9 Persian
  auto-fit, plate contrast calc (>=4.5:1).
- `faProbe.tsx` — FA shaping/contrast probe composition (evidence still).
- `kin69.json` — kinetic beat-snap table (3 owner words; sentence-start rule wins).
- `f22_manifest.json` — F22 2.5D window manifests (inherited v66/v68).

## Companion artifacts (repo root)
- `presets/v69_prosuite2_baseline.json` — the v69 baseline (A1 beat-sync / A2 smart ducking /
  A3 NR / A4 de-reverb / A5 loudness / MO1 / MO2 / TX1-TX3 / DL1-DL2, all measured).
- `presets/encoding_profiles.json` — DL2 platform profiles (PERSONAL default master+preview;
  IG/YT-Shorts/TikTok variants on request only).
- `scripts/autoreframe69.py` — MO2 auto-reframe module (registered reusable; emits a Remotion
  EDL; applied only on owner request).

## v69 findings
- v68's end-card `lastPop` was DEAD CODE (pop base used the raw char index while the reveal
  schedule indexes non-space glyphs). Found by the v69 zoned-diff assert (dead-layer detector);
  fixed with the ordinal base; bounce now fires 2175-2182 on the final glyph only.
- Guard vs v68: outside declared windows the render sits at the ~1.0 gray-level Chrome
  rasterizer floor (uniform, no shift/gamma); active layers measured by zoned signals
  (whip 3.69, elastic 5.34, bounce 1.01 in tight glyph box).
- Loudness POST-AAC I=-14.0 / TP=-1.5 (alimiter -1.55dB `level=disabled` peak-shave fixed the
  AAC overshoot on SFX transients; I unchanged). Asserts 37/37 decoded from master.
