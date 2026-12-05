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

## Pipeline lessons PL1-PL8 (encoded at PHASE 51, source = Ph50/51 field logs)
- **PL1 loudnorm fallback chain** — ffmpeg loudnorm (linear+dynamic), alimiter, acompressor
  may ALL fail the -14 window on speech-heavy mixes. Proven: numpy gain (binary search on
  ebur128) + tanh-knee limiter at -2.16dBFS SAMPLE ceiling. Hot beds (AAC overshoot up to
  +1.2dB, e.g. 'Wallpaper') need the ceiling pushed to -4.5dBFS. ALWAYS verify ebur128
  peak=true POST-AAC on the delivered file, never on the wav. acompressor threshold/makeup
  are LINEAR amplitudes, not dB. Gentle glue = threshold 0.5 (-6dB) ratio 2 attack 25ms —
  a -18dB threshold on a -18 LUFS voice squashes 4 LU (Ph51 measured).
- **PL2 dynamic face bands** — measure head-top/chin per footage (cv2 cascade envelope);
  if the face crosses default bands, override hook/caption bands and log overrides in the
  assert JSON. Card windows: visible region = [crop.y, crop.y + cardH/scale_in] must
  contain [head_top_min - pad, chin_HaarBox_max + pad]; scale_in >= cardW/720 (video must
  always cover the card). Haar boxes include beards: budget ~24px below the chin LINE.
- **PL3 music fetch** — Mixkit hotlinks 403; Incompetech direct downloads OK (CC-BY,
  credit line M6 mandatory). Beat-trim from first strong onset; duck -15.5dB under speech
  with 0.12s ramps; full level hook/outro only.
- **PL4 sandbox recycling** — background jobs die between turns. Run pipelines
  synchronously in-turn AND checkpoint every stage to disk (voice chain, beds, mixes,
  PL1 finals, masters); resume from checkpoints, never re-decode what exists.
- **PL5 render verify** — Remotion pipe can mask bundle failures (byte-identical output).
  Assert EXIT=0 + size delta + probe frame before accepting a render. First-attempt
  render errors: ONE retry per the engine lock before any diagnosis.
- **PL6 cv2 seeks** — random cap.set seeks are slow AND can silently return None on some
  H.264 files. Frame audits = ONE sequential pass with a stash-set of needed frames;
  compute MADs/std/energy streaming during the pass.
- **PL7 ref-only honesty** — silero-vad / auto-editor unreachable in sandbox = logged
  REF-ONLY in triage, never claimed as run.
- **PL8 micro-fix nametag single-draw** — still pending owner approval (Ph48); do not
  unilaterally change nametag grammar.
- **wave PCM trap (Ph51)** — wave.writeframes accepts BYTES: passing a float32 numpy
  array silently doubles the file (4 bytes/sample) and every downstream measurement
  reads garbage (TP +4dB). Always `.astype(np.int16).tobytes()`.
- **Fade-out before loop reveal** — the loop-reveal overlay must be a SIBLING of the
  faded outro root, never nested inside it (opacity multiplication kills the reveal and
  the last frame goes black: seam MAD 106 vs limit 2).


## PROVEN_RECIPE pre-process step (permanent from PHASE 60)

Before any edit: (1) T0 recon = ffprobe + quick ASR (z-ai asr, <=30s chunks) +
D0 grade scan + shot inventory flags (FORMAT BANK F-B3) -> ONE ask-user call
within 10 min; (2) full whisper word-ts ASR; (3) grade rescue on source clips;
(4) EDL with C1-C7 + Murch ideas_log; (5) Remotion render chunks -> concat;
(6) audio chain + two-pass -14 LUFS; (7) mux post-AAC loudness check; (8) asserts
+ mog 6/6 + critic + FIT; (9) NIT-PICK sheet + outputs/ archive; (10) separate
final report + ROTATE reminder.
