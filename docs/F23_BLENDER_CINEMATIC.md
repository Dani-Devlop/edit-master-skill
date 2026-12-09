# F23 BLENDER-CINEMATIC — optional 3D layer (registered PHASE 63)

## F23.0 HONESTY
This preset uses Blender for REAL 3D camera moves (orbit, bullet-time, dolly-zoom) that
Remotion 2.5D parallax cannot replicate. Render time 5-10x longer than Remotion (v63
measured: Remotion ~2.5f/s vs Cycles CPU ~14.18s/frame at 720x1280x24).
Owner must explicitly request "F23" or "3D cinematic" to activate; default = Remotion-only.
Never claim 3D for 2.5D scenes: v63 scenes are REAL Blender 3D cameras over a LAYERED
reconstruction (bg plate + rembg cutout plane) — fidelity tier logged per scene, NOT
volumetric 3D. Single-frame orbit is capped at ±28° (56° arc): a 180-360° orbit on a
single-frame source would ship plane edges (no back geometry) — rejected honestly.

## F23.1 MOVE BANK (Blender-only, real 3D)
- **orbit_arc**: camera arc around subject with real depth parallax (v63: ±28°, eased,
  R 2.2m, motion blur shutter 0.45). Spec range 180-360° achievable ONLY from
  multi-view/multi-frame sources (logged as source-dependent).
- **bullet_time**: freeze frame + camera arc sweep + motion blur streaks. Needs a
  >=1.2s speech-free window (lip-sync lock). v63: REJECTED (no such window at chapter
  boundaries — gaps 0.26/0.58/0.22s; would freeze talking mouths mid-word).
- **dolly_zoom (Vertigo)**: subject size LOCKED (focal = f0 * d(t)/d0 on the person
  plane distance) while background compresses via real lens shift + camera dolly
  (v63: d 1.9->2.9m, f0 31.4mm, 27f, shutter 0.30).
- **crane_shot**: camera rises vertically with real perspective change (not yet exercised).

## F23.2 MOVE BANK (Remotion 2.5D — stays Remotion)
crash_zoom, eyes_in, whip, fpv_drone, soul_look (all Remotion-native).

## F23.3 PIPELINE
Remotion renders ~90% scenes -> Blender renders F23.1 scenes (2-3s clips) ->
ffmpeg concat with crossfade 0.3s at boundaries (v63: Blender windows are rendered as
separate mp4s, placed as OffthreadVideo layers over the Remotion body — frame-exact
handoff, accent flash 3f at scene entry; zoom-through handoff into outro kept).

## F23.4 EVIDENCE (per Blender scene)
render time + samples + depth map debug frame + fidelity tier. v63 measured:
- s1 orbit: 58f, 14.18s/frame, 24 samples, wall 822.3s — tier: 3D camera + layered reconstruction
- s2 vertigo: 27f, 14.23s/frame, 24 samples, wall 384.2s — tier: 3D camera + layered reconstruction
- depth debug sheets: out/depth/s1_depth_debug.jpg, s2_depth_debug.jpg (frame | cutout | layer-depth viz)
- bridge: mcp-for-blender addon socket localhost:8765 (execute_code), headless via Xvfb

## F23.5 GUARDS
Engine lock: Remotion PRIMARY (all scenes default); Blender OPTIONAL for F23.1 moves
only; Blender failure -> Remotion 2.5D parallax fallback (Tier-3 fidelity, logged).
Placement rule: Blender windows ONLY in non-speech windows (laugh bursts, gaps,
post-speech tails) — frozen-frame mouths over speech = lip-sync violation.


---

# F23 v64 UPGRADE (registered PHASE 64, 2026-12-08) — TRUE 3D achieved

v63 post-mortem (docs/v63_postmortem.md) showed the 2-plane layered reconstruction read as
flat stills. v64 rebuilds every F23 element as **real extruded/beveled meshes in scene
space** (text objects extrude+bevel_depth, phone = beveled box + textured screen face, loft
set = real wall/floor/shelf/prop meshes, area lights, DOF). Camera convention learned the
hard way and baked into the recipe: **Blender primitive ops bake loc/rot into mesh vertices
— always create primitives at origin and set object.location/rotation_euler/scale via the
data API; never pass loc/rot to primitive_cube_add/plane_add** (double-transform bug made
subjects float/lie flat). Camera convention: rot_x = pi/2 looks +Y.

## v64 scene table (Blender 4.3.2 Cycles CPU, 720x1280@24, mcp-for-blender socket :8765)
- **S3** `orbit_arc_180deg` comp 850-922: 72f, wall 2426.6s (33.7s/f), 12 samples, denoised, shutter 0.4 — tier: EXACT 3D environment + billboard subject card
- **S4** `bullet_time_freeze_sweep` comp 552-624: 72f, wall 2149.9s (29.86s/f), 12 samples, denoised, shutter 0.65 — tier: EXACT 3D (frozen plate + true 3D meshes)
- **S5** `logo_sting_plus_endcard` comp 2100-2184: 84f, wall 1189.3s (14.16s/f), 12 samples, denoised, shutter 0.4 — tier: EXACT 3D
- **S6** `keyword_pop_left` comp 448-484: 36f, wall 350.0s (9.72s/f), 12 samples, denoised, shutter 0.0 — tier: EXACT 3D (alpha overlay)
- **S7** `keyword_pop_right` comp 716-752: 36f, wall 347.4s (9.65s/f), 12 samples, denoised, shutter 0.0 — tier: EXACT 3D (alpha overlay)
- **S1** `push_in_orbit8deg` comp 0-48: 48f, wall 682.5s (14.22s/f), 12 samples, denoised, shutter 0.35 — tier: EXACT 3D
- **S2** `dolly_zoom_vertigo` comp 210-282: 72f, wall 1806.9s (25.1s/f), 12 samples, denoised, shutter 0.3 — tier: EXACT 3D
- **S1** `push_in_orbit8deg` comp 0-48: 48f, wall 682.5s (14.22s/f), 12 samples, denoised, shutter 0.35 — tier: EXACT 3D
- **S4** `bullet_time_freeze_sweep` comp 552-624: 72f, wall 2149.9s (29.86s/f), 12 samples, denoised, shutter 0.65 — tier: EXACT 3D (frozen plate + true 3D meshes)
- **S2** `dolly_zoom_vertigo` comp 210-282: 72f, wall 1806.9s (25.1s/f), 12 samples, denoised, shutter 0.3 — tier: EXACT 3D

Total Blender wall: 8953s for 612 frames. Engine probe: Cycles 12.2s/f vs EEVEE-Next(llvmpipe) 30.4s/f — **Cycles CPU wins on CPU-only boxes**.

## F23.1 v64 move bank additions (all TRUE 3D)
- **orbit_arc_180**: full 180° orbit inside a SYMMETRIC true-3D room (4 walls, shelves both
  sides, practical strip lights) + camera-facing subject card (billboard) — real parallax on
  every mesh; the card is logged as 2.5D subject plate (single-frame source has no
  volumetric person). v63's 180° rejection applied to 2-plane rigs; with a complete room the
  180° arc ships clean.
- **dolly_zoom_vertigo (true 3D subject)**: lens 24→70mm with camera dolly keeping the REAL
  3D phone size constant — background compresses via genuine FOV shift.
- **bullet_time**: frozen subject plate + falling extruded meshes (VIEWS / -90% / arrows) at
  1/20 speed + camera sweep, Cycles motion blur shutter 0.65.
- **alpha keyword pops**: extruded beveled text over film_transparent renders, composited
  over footage in ffmpeg (3D type system, NOT flat caption boxes).
- **logo_sting + 3D end card**: extruded KKN logo spin-in + extruded end-card headline.

## F23.3 v64 pipeline (frame-exact splice)
Remotion renders the full comp (Blender windows left as plain footage) -> every incoming
segment gets a 7-frame frozen head -> ffmpeg xfade chain (0.3s crossfades). Sum(durations)
- N*overlap = exact comp length (2184f = 91.0s), so captions/audio never shift. Alpha pops
overlay via enable='between(t,a,b)'. Audio muxed after (v57.1 mix untouched), loudness
measured POST-AAC with auto-iteration.

## F23.5 MANDATES (owner, phase 64)
- Blender MCP connection MUST be verified with a real cube+camera test render before any
  scene render (T2; 8.0s test at 640x360/32spp). BLOCKER + honest Telegram report if down.
- No 2D fallback, ever. No fake "3D" from ffmpeg/PIL. Skipped elements => say so.
- One .blend project saved (v64_scenes.blend) + per-scene copies + Z-pass depth debug frames.
- Cycles CPU measured ~12-31s/frame at 720x1280 (2-core sandbox) — budget accordingly;
  P64_RESUME=1 skips already-rendered PNGs (crash-safe retries).
