# v63 POST-MORTEM — why v63_hybrid_master.mp4 failed (facts, no blame)

Date: 2026-12-08 · Phase: 64 · Verdict inputs: owner rejection + artifact forensics

## Owner verdict (received)
(a) wrong source — skiing/snowboarding podcast instead of the owner's tech video;
(b) zero 3D — flat 2D caption overlays, blur cuts, end text card; Blender bypassed.

## Forensic findings

### P1 — Did the Blender MCP actually connect? YES (log evidence)
- `scripts/p63/out/blender_server.log`: ahujasid/mcp-for-blender addon served commands on
  port 8765; `execute_code` calls executed; **85 real Cycles frames rendered** through the
  bridge (s1 58 frames + s2 27 frames), saved PNG by PNG with per-frame times.
- `scripts/p63/out/blender_render_times.json`: s1 = 822.3 s wall / 14.18 s-per-frame /
  24 samples; s2 = 384.2 s / 14.23 s-per-frame / 24 samples. **~20.1 min of true Blender
  rendering.** MCP was NOT unreachable — contrary to the failure we were told to check first.

### P2 — Was it real 3D? NO — 2.5D layered reconstruction (honestly logged at build time)
- `scripts/p63/b3_scenes.py` docstring: "layered reconstruction (bg plate + rembg cutout
  plane), fidelity tier logged". Each scene = **2 textured planes** (background plate +
  person cutout) in Cycles; the orbit/dolly moved a camera around two parallel cards.
- The 180° orbit was honestly rejected at build time ("single-frame source has no back
  geometry — plane edges would ship broken"); a 56° arc shipped instead.
- Rendered at 720×1280, 1.9 s and 0.9 s clips. Frame forensics: `v63_hybrid_master.mp4`
  at 22.3 s and 60.5 s is byte-frame-identical to `blender_s2_dolly.mp4` / `blender_s1_orbit.mp4`
  — the Blender clips WERE composited full-frame into the master (OffthreadVideo via
  `BlenderLayer` in `Podcast63.tsx` lines 296–307 + EDL windows 662–689 / 1789–1847).
- Perceived result: a 2-plane reconstruction over ≤2 s reads as a still photo — owner's
  "zero 3D" verdict is fair. Fidelity tier was 2.5D, never EXACT 3D.

### P3 — Render time: real Blender (~20 min), not the bypass problem
- 1206.5 s total > 2 min threshold → the renders were genuine; the problem was elsewhere.

### P4 — Root causes (ranked)
1. **WRONG SOURCE**: `SRC = 4_5799590297948130452.mp4` (58 s, two-host skiing/snowboarding
   podcast). The owner's tech video (blue cap + orange phone, 86.1 s, sha256 5db82126…)
   sat in upload/ and was previously used by v57/v57.1 — identical sha256.
2. **2.5D passed off as the 3D deliverable**: two-plane reconstruction has no true depth;
   visually flat → rejected.
3. **Assembly never surfaced the 3D beats**: the master pipeline (p63_render.sh 3-chunk
   Remotion concat + audio-only p63_master.py) shipped the Blender clips as two brief
   photo-like cameos; no 3D title, no 3D end card, no 3D lower-thirds existed at all.

## Fixes shipped in v64 (owner directives EDIT FIX §2 + T3/T4)
- Source locked to owner's tech video (sha256 verified, ASR keyword check, frame probe).
- TRUE 3D Blender scenes: extruded/beveled title + end card, dolly-zoom on a real phone
  mesh, 180° orbit in a true 3D loft set, bullet-time sweep with motion blur, 3D sting,
  alpha 3D keyword pops — every element a beveled mesh in scene space.
- One .blend project saved (v64_scenes.blend + per-scene copies), render manifest with
  per-scene time/samples/depth map, fidelity tiers logged honestly.
- v63 artifacts quarantined to rejected/v63/; v63 captions/timings never reused (v64
  rebuilds captions as clean minimal subs from the v57 word timestamps of the SAME audio).
- outputs/ deleted from GitHub; renders stay local-only (owner directive).
