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
