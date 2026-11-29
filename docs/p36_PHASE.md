# Phase 36 — MCP-FIRST EDIT + REFERENCE-REPLICA (v36 WELCOME MV)

## Engine truth
- PRIMARY RENDER ENGINE: **Remotion 4.0.547** (MCP-style code-motion project at
  /tmp render root; installed via npm; render command actually executed:
  `npx remotion render src/index.ts V36 out/v36_raw.mp4 --codec h264 --crf 18 --concurrency 2`
  - 835/835 frames, 5 iterations).
- Support: ffmpeg 7.x (beatmap wav, loudnorm 2-pass, mux+faststart), librosa
  (172.27 BPM grid, 79 beats), rembg u2net (103 mattes; content-crop 658x504@36,200;
  int16 overflow fix), z-ai sandbox fonts OFL.
- MISSING (honest): Blender, FilmCraft, EffectCraft (not headless-installable);
  HyperFrames skipped per owner stack list; PIL NOT used as render engine.
- Live refs (YT/IG) bot-blocked -> replica target = stored grammar
  (docs/REFERENCES.md) per task 2.3 fallback.

## Deliverable
- v36_master.mp4: 720x900 30fps 27.84s h264+aac, 835 frames, faststart,
  loudnorm I=-14.04 LUFS / TP=-2.28 dBTP (2-pass, -14+-0.5 / <=-1.5 PASS),
  sha256 60e28dae32ab6ec0c89c61519ff527ae...
- Evidence: 19-frame contact sheet + 7 decoded crops (V1 shadow, V2 bite mono+volt,
  V3 endcard content-only, V4 listicle fit + bite fit, V5 face-clean, V7 matte,
  A3 NOW-behind-torso) - all decoded FROM the delivered file.
- Critic: agent-run rubric 8.5/10 motion-language match (evidence/critic_p36.json);
  OWNER decides post/iterate. No self-certified gate numbers.

## V-fix ledger (each verified on decoded crops)
V1 contact shadow alpha-composited soft ellipse - PASS (V1 crop)
V2 invert accents volt/mono only, no blue - PASS (bite crops; CSS-invert blue bug fixed)
V3 no internal/spec text; end card content-only - PASS (V3 crop)
V4 lockups/tabs/bites fit inside frame, no glyph crop - PASS (listicle+bite runs, 7 glyphs)
V5 no volt pixels on faces - PASS (V5 crop)
V6 PD painting n/a this phase (no artwork scene) - exempt/unused
V7 clean mattes (rembg+alpha-levels, int32 fix), no torn blobs - PASS (V7 crop)

## Bank / licenses
Repos cloned+adopted as vocabulary: motion-skills (MIT), ghost-editor (method only),
remotion-ads (MIT), remotion-captions-themes (MIT), ffmpeg-skill (reference),
claude-animation-skills (reference), edit-master-skill (owner). Fonts OFL from repo
assets/fonts. prompt-motion.com Cloudflare-blocked (prior sessions) -> stored internal
bank used (honest). No watermarked stock; only user-supplied MV footage.
