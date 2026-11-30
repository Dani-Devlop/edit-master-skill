# p45-render — PHASE 45-R3 v45 VOLT platform-safe polish (Remotion 4.0.547)

v45 = v43-volt (VoltReel43) polished with the real 2026 IG/Shorts/TikTok safe zones,
pace rules and the 5 owner fixes (L1-L5). Base chain: v43 master -> v44 face-safe tape
-> v45 platform-safe. ADDITIVE: never edits components/p43-render or p44 work.

- `src/Volt45.tsx` — composition VoltReel45 (props: `target: ig|shorts|tiktok`)
- `src/volt_layout.json` — copy of the canonical `layouts/volt_layout.json` (data file)
- `src/volt_geometry.json` — generated from layout JSON + measured face bboxes
  (`scripts/p45_gen_geometry.py`); consumed by the component AND `scripts/p45_assert_layout.py`
- assets (public/): fonts (Inter/Montserrat/SpaceMono/PlayfairItalic/ArchivoBlack),
  media/source_clean.mp4, avatar.png, noise.png — workspace-side, not committed (same as p43)

Render (ENGINE LOCK — Remotion 4.0.547 local, the only render engine):

```
npm install          # pins remotion 4.0.547 / react 18.3.1
npx remotion render src/index.ts VoltReel45 out/v45_video_ig.mp4 \
  --codec h264 --crf 18 --concurrency 2 --props '{"target":"ig"}'
# audio: mux the v44 master audio stream (ffmpeg -map 0:v -map 1:a -c copy)
```

Delivered master: `download/v45_volt_platformsafe_master.mp4`
(sha16 c54bb3a46a9cba77, 45.8s, 720x1280@30 H.264).
