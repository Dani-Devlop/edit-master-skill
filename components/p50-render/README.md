# p50-render — EDIT#3 outdoor walking talking-head (v50)

- Composition: `VoltReel50` (1332f = 44.4s @30fps, 720x1280, IG target)
- Engine: Remotion 4.0.547 local ONLY (`npx remotion render src/index.ts VoltReel50 out.mp4 --codec h264 --crf 18 --concurrency 2`)
- Source: owner outdoor walking selfie; pre-process chain (ffmpeg/cv2 measurement layer):
  vidstab 2-pass (smoothing 24, zoom 3) -> cv2 face-track reframe (zoom 1.07, eye line 33.6%)
  + highlight roll-off (soft knee 0.80, sky clipping 30.6% -> 0.0%) + grade (contrast 1.04, sat 1.03)
  + wind denoise (highpass 90 + afftdn nf=-22, voice 0dB, loudness delta -0.2 LU)
- Audio: speech (voice 0dB) + R1 bed "Life of Riley" Kevin MacLeod CC-BY 4.0 (103.4 BPM,
  duck -15.5dB under speech w/ 0.12s ramps, HIT f0 + outro) -> master -14.2 LUFS / TP -1.7 (ebur128 post-AAC)
- Style: v47-volt-facecard ADAPTED (owner answer 2026-11-30): dark semi-transparent plates +
  white text on live footage; volt glyphs never on sky; canvas scenes = v47 grid system
- Face bands (dynamic keep-out wins): head-top min y19.5% -> live hook plate y186-232px;
  chin max y63.2% -> live captions y835-988px; canvas scenes use layout truth (BF y65-89.5%)
