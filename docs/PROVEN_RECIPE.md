# PROVEN RECIPE — IMMUTABLE FLOOR (M2)

> This file lists EXACTLY what made v36/v37 good. New tools are ADDITIVE only
> (M3): they live in `components/adopted/<name>/` and NEVER refactor/overwrite
> `components/p37-render/` or the baseline presets. If a new render scores worse
> than the floor on any axis, FIX or REVERT to this recipe (M4 regression guard).

## Engine (only what actually ran)
- **Remotion 4.0.547** local render (chrome-headless-shell) — ALL motion, transitions, UI.
  Base project: `components/p37-render/` (working, do not rebuild).
- **ffmpeg 7.1.5** — reorder/cold-open, loudnorm 2-pass, limiter, decode verification.
- **faster-whisper 1.2.1** (small int8) — word-level timestamps + KMeans(2) MFCC+YIN diarization.
- **PIL** — contact sheets, [source|ours] pairs, evidence crops (decoded from the delivered master).
- Fallback chain (honest logging only): Remotion > Blender > FilmCraft > EffectCraft > HyperFrames > Playwright > PIL.

## histmap helpers (components/adopted/histmap/helpers.py)
- `spring_pop` entrances · `smootherstep` easing · `parabolic_hop`
- `alpha_composite` shadows/glow FULL path (soft elliptical contact shadows, light-phase safe — NO black blobs, NO drag marks)
- caption auto-fit 34→28pt (no clipped glyphs, OCR-readable)
- sparse foley 0.20–0.28 gain · keyframe QA
- ffmpeg pipe close protocol

## V1–V7 visual fixes
- V1 alpha_composite contact shadows everywhere · V2 invert accent ONLY on single accent ·
  V3 NO internal/spec labels · V4 auto-fit typography, no edge-clipped glyphs ·
  V5 no accent/marks on faces · V6 artwork/brand assets keep original color ·
  V7 clean cutout mattes + correct contact shadow.

## Caption system (talking-head)
- Two-font karaoke: **Inter 800 / Montserrat bold** body + **Playfair italic** keyword,
  ONE accent color per scene, red active-word highlighter, center-first with gap filling,
  blur fade-in, safe-zone y≤980 + bottom scrim (clear of IG UI), auto-fit 42/38/34.

## Motion/scene vocabulary that scored
- Cold-open hook (most quotable 1–2s replayed first) + kinetic lockup, no logo/intro.
- Name lower-thirds (spring_pop in, clean out) with voice-attribution grammar.
- Punch-in on cuts (cumulative zoom ≤1.13), dutch ≤3°, face-track reframe.
- Scene logic: announce→A-roll, DESCRIBE→B-roll/UI/list/before-after; static head never >3s unchanged.
- Pseudo-UI: DM/comment bubbles, listicle rhombus+bars, counter ring/odometer, before/after TALK→DO.
- Pattern interrupt at garbled speech: desat + audio dip + push-in + snap-back flash.
- Full-screen quote/graph scenes with camera-track; graph semantics must match the words.
- Pixel/scramble-decode lockups, highlighter tape, brackets, pixel confetti, color-world scene
  backgrounds (PHASE 39 ref vocabulary, additive on top of the proven base).
- End card: source brand zoom + seamless loop.

## Audio
- Cue-sheet discipline: clicks=text, highlighter=tick, whoosh=transition, riser/impact=slam.
- Music bed LOW + speech-duck (-18dB region); foley 0.20–0.28.
- **loudnorm -14 LUFS ±0.5, TP ≤ -1.5 dB — MEASURED on the final master, never asserted.**

## Acceptance
- Evidence-or-INVALID: every claimed fix/pass ships a decoded crop from the delivered master.
- Contact sheet (1 frame/scene) + master shipped; motion-aware blind critic
  (frame-PAIRS/deltas + audio cues) to ≥8/10 (stop-loss 2/method).
- **OWNER eyeballs and decides. No self-declared gate numbers.**
- Regression guard (M4): side-by-side [v37 baseline | new] — never ship worse on
  captions, shadows, palette, fit, faces, or motion.

## Baselines
- `presets/v36_baseline.json` (MV floor, sha 60e28dae32ab6ec0, critic 8.5/10)
- `presets/v37_talkinghead_baseline.json` (talking-head floor, sha 30499677fc73bc6f)

## Phase 39 additive wins (kept on the floor after critic rounds)
- Mode A color-world interstitials on static gaps (F1 volt world, F2 phone-UI world,
  F3 maroon starburst bridge, F4 mascot+scribble world) — worlds BELOW karaoke captions.
- Scramble-decode lockup entrance (<=0.6s L->R resolve) + dark legibility plate behind
  hook type over footage (V4).
- PRIORITY CHIPS (HIGH/MED/LOW) on listicle rows; word-odometer (never invented $ numbers).
- Designed brand end card over any source outro decay; loop-fade into the hook.
- Chunked frame-range rendering (0-818/819-1638/1639-2453) + stream concat + measured
  limiter headroom (-2.3dB) + linear gain — for long masters on small sandboxes.
- ffmpeg exit-hang at EOF on concatenated streams: rebuild as video-remux + filter-concat
  audio + `-shortest` mux (decode verified via -progress; frames all decodable).
