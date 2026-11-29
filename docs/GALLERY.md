## PHASE 43 — TWO EDITS (2026-11-30)
- **v43-car** Porsche 911 GT3 restrained dark-neon: `download/v43_car_master.mp4` · 14.47s ·
  720x1280@30 · engine Remotion 4.0.547 local · cold-open wing detail, 0.5x/1.5x eased
  ramps, whip<=5f, match-cuts (line: underline->horizon; circle: wheel ring->rpm ring),
  VERIFIED spec chips + leader lines, RPM counter-ring, tape, loop-hold outro.
  Restraint R1-R6 verified (no aurora, bloom r<=8 i<=0.5, ring 3px a<=0.6, grain 0.05,
  vignette 0.28, interior blacks lifted readable). **I=-13.9 LUFS TP=-3.8 dBFS (measured)**.
  Blind critic (motion-aware, r1): **8.7/10**. Evidence: `download/p43_evidence/` +
  `v43_car_contact_sheet.jpg` + `v43c_guard_pairs.jpg` [v41|v43].
- **v43-volt** F15 VOLT personal-brand (grey-sweat talk-head): `download/v43_volt_master.mp4`
  · 45.8s · confetti+lockup hook, volt karaoke, IG profile card (REAL isnet avatar cutout,
  NO invented handle/stats), zoom-through shrink, sparkle listicles, quote cards DOF,
  volt outro. **I=-14.3 LUFS Peak=-1.6 dBFS (measured)**. Blind critic r1: **8.8/10**.
  Evidence: `download/p43_evidence/` + `v43_volt_contact_sheet.jpg` + `v431_guard_pairs.jpg`
  [v37|v43]. Floor preset: `presets/f15_volt_personalbrand_baseline.json`.
- Telegram LIVE (caption "Test Edit Skill"): car master + volt TG encode + 4 sheets.
- Library bank: `components/prompt-bank/L1_L2_L3_L4_BANK.md` (L2 banked free-tier, L3 7
  creator prompts, L1 partial 15 titles, L4 blocked-soft honest log; zero fabrication).
- Repo: `components/p43-render/` additive source; docs/p43/PHASE43.md; commit 4d711b8.

# GALLERY — delivered renders, scores, evidence (Phase 31)

All artifacts measured on DELIVERED files (delivery lock). Repo copies in `test-results/p31/`.

## T-1 v26 FULL MASTER — WELCOME (IDK ft. Eminem & J Dilla)
- File: `T1_welcome_v26_9x16.mp4` · 27.9s · 1080x1920@30 · sha256 `7a2deb83e2a3488e...c42006240`
- Cover: `cover_v26.jpg` · Contact sheet: `contact_sheet_v26.jpg` (12 decoded moments)
- **FULL GATES: 29 PASS / 1 honest** — B1-B10 ALL YES; B8 off-palette 0.0;
  B9 hook 0.889-0.896W with 20px clearance; B10 census 700 frames / 0 overlaps;
  IG1 onset-lock PASS; IG3 loop-sim 0.918; G8 loudness -14 LUFS TP<=-1.5.
- Blind critic x3 (frames-only): showcase median **7.7** (v25 was 7.3; 8.5 = stretch).
- LF6 replica-live: vs raw source MV median 3.5 (edit grammar deliberately diverges
  from bare footage); match% vs IG reference reels PENDING (yt-dlp bot-block since 26.04).
- Sound design: cues (sub/riser/whoosh/tape-stop/impacts/echobed/crackle) + kick
  reinforcement, 2-pass loudnorm — cue sheet `t1_v24_cuesheet.json`.
- Telegram LIVE: msgs 783-787, caption "Test Edit Skill".

## v26 SHOWCASE (10s protocol)
- Gates: 28 PASS / B10+LF6 stage-pending; sheet `showcase_sheet.jpg`.

## Q4 MODULE MATRIX (5 genres x banked modules)
| # | genre | living % | off-palette | verdict |
|---|-------|----------|-------------|---------|
| 1 | cars | 91.1 | 0.0 | PASS |
| 2 | fitness | 87.2 | 0.0 | PASS |
| 3 | education | 93.3 | 0.0 | PASS |
| 4 | branding | 95.9 | 0.0 | PASS |
| 5 | mindset | 67.5 | 0.0002 | PASS |
- Sheet: `matrix_sheet.jpg`; scores `matrix_scores.json`; probes 4s, 720x1280.
- Full preset-driven reels queued (renderer generalization).

## HARDENING (regression negatives — all MUST FAIL, all DO)
Palette leak -> B8 FAIL (0.78) | cropped hook -> B9 FAIL (0.97W, 0px) |
burned labels -> B7 FAIL | dead frames -> G1 FAIL | glyph overlap -> B10 FAIL.
Evidence: `hardening_negatives.json`.

## PLATFORM MASTERS
Reels/Shorts/TikTok = 9:16 native (sha-equal master) · Telegram 720x1280 ·
LinkedIn 1:1 + 4:5 blur-pad (caption band safe) · loudness carried from master.

---

# PHASE 32-R2 deliveries (2026-11-28)

All artifacts measured on DELIVERED files. Repo copies in `test-results/p32/`.

## F4 histmap replica (adopted module demo)
- `histmap_replica_7s.mp4` · 7.0s · 720x1280@30 · h264+aac — Telegram msg 796
- EXACT helper adoption (spring_pop/parabolic_hop/smootherstep/extract_green_screen_sprite/
  draw_flame_cluster) + gotcha helpers; relief plate #B59F78/#F4F7FA/#4B7282; ZERO neon
  route lines (0 violation px; 70px AA blend residual logged); foley 14 accents @0.20-0.28;
  QA 6 keyframes (histmap_replica_sheet.jpg)

## F5 prompt-bank replicas
- `prompt1_hook_slam_3s.mp4` — volt world, off-palette 0.0, hook 0.70<=0.92 (F3 advance fix visible)
- `prompt2_shrinkcard_3s.mp4` — histmap world, off-palette 0.0

## F7 preset reels (generalized preset renderer, msgs 805-809)
| reel | dur | census off-palette | hook span (decoded) | verdict |
|------|-----|--------------------|--------------------|---------|
| preset_cars_12s | 12.0s | 0.0 | 0.60 | PASS |
| preset_fitness_12s | 12.0s | 6e-05 | 0.637 | PASS |
| preset_education_12s | 12.0s | 0.0 | 0.633 | PASS |
| preset_branding_12s | 12.0s | 6e-05 | 0.622 | PASS |
| preset_mindset_12s | 12.0s | 0.0 | 0.611 | PASS |
All: 720x1280@30, B&W-graded footage (S2), foley-composed audio -> loudnorm, QA 6
keyframes each, no internal labels. Captons: "Test Edit Skill — preset <genre>".

## F8 supercut v2 (msg 811)
- `supercut_v2_31s.mp4` · measured 30.5s · loudness **-14.2 LUFS** (ebur128 on final)
- 13 variety segments (5 preset reels + histmap) + designed end card + loop-hold
  (tail = cold-open frame 0); per-segment world-aware census ALL PASS
- Loudness fix documented: sparse foley mix cannot reach -14 within TP; dense bed
  RMS-normalized to ~-21 LUFS before loudnorm (supercut_v2_report.json)

## F9 self-critic x3 (rubric-only, honest)
- Supercut sheet 12 frames: median **6.2** (runs 6.3/6.2/5.5) — NO IG target refs
  reachable (P1/P2/P3 absent since ingest; yt-dlp bot-blocked since 26.04) → match%
  stays PENDING; nothing fabricated. selfcritic_supercut_x3.json

## v36 baseline registration (PHASE 37, msg STEP 0)
- v36 WELCOME MV master `sha256:60e28dae32ab6ec0` · 27.84s · 720x1280@30 · Remotion 4.0.547
- blind critic (agent rubric on decoded frames): **8.5/10** overall motion-language match
- `presets/v36_baseline.json` = registered quality FLOOR: all future renders match or
  exceed v36; target = the IG/YT reference look (side-by-side >= 8/10)
- engine chain locked: Remotion > Blender > FilmCraft > EffectCraft > HyperFrames >
  Playwright > PIL (honest logging, never claim an engine that did not run)

## v37 EKKO CAST talking-head edit (PHASE 37)
- master 81.97s 720x1280@30 · cold-open hook reorder + full playbook render (Remotion 4.0.547)
- loudness MEASURED on final: **-14.5 LUFS / TP -1.7** (contract met), LRA 4.3
- blind critic stills rubric: r1 4.9 → r2 5.0 (2 render iterations; residual items owner-decision,
  see docs/p37/PHASE37.md); single-accent discipline + natural grade scored 8 by critic
- evidence: docs/p37/evidence/ (15-scene contact sheet, [source|ours] pairs, 11 V-fix crops)

## PHASE 39 — floors locked + regression guard (STEP 0)
- v37 master sha256:30499677fc73bc6f (81.97s) registered in
  `presets/v37_talkinghead_baseline.json` as the talking-head FLOOR;
  v36 sha256:60e28dae32ab6ec0 remains the MV floor. `docs/PROVEN_RECIPE.md`
  = immutable proven pipeline (M2); new tools additive-only (M3).
- Motion-aware critic defined (SKILL.md "Quality floors"): frame-PAIRS/deltas
  + audio cues; target >=8/10 vs refs; stop-loss 2/method.
- Owner verdicts: v36 sheet eyeballed OK (critic 8.5). v37 verdicts PENDING on
  the recorded owner-decision items (outro CTA/handle invention, voice-tag
  grammar, stills-only motion polish) — no verdict fabricated; v39 must clear
  the M4 regression guard vs v37 on every axis before owner eyeball.
- CI disabled: .github/workflows removed; pushes trigger nothing (NO-RUN/NO-CI).

## v39 EKKO CAST × 4-quadrant ref vocabulary (PHASE 39-FINAL)
- master 81.86s 720x1280@30 · sha256:77a74f1a85db4c06 · Remotion 4.0.547 (3-chunk render)
- loudness MEASURED: I=-14.2 LUFS / TP=-1.7 dBFS / LRA 4.6 (contract met)
- F1-F4 ref worlds landed on all former static gaps + priority chips + word-odometer +
  clean EKKO CAST end card over the source's own glitch-decay outro
- blind critic rounds: 5.0 → 5.0 → 6.0 (independent subagent, frames-only); M4 guard vs
  v37: no axis regressed; captions/kinetic/ui/scene-logic/motion all improved
- evidence: docs/p39/PHASE39.md, v39_contact_sheet, v39_guard_pairs, 16 decoded crops;
  owner verdict PENDING (owner eyeballs and decides post/iterate)

## v39.1 polish re-render (PHASE 41 STEP 0)
- master 81.91s `sha256:d51b9fc62e45ca2c` · Remotion 4.0.547 (3-chunk, 2-core)
- loudness MEASURED on final AAC: **I=-13.7 LUFS / TP=-2.4 dBFS** (contract met)
- Ph40 P1-P5 verified by decoded crops from the delivered master:
  P1 hook = upper-third lockup, no card over face/mic, no full-frame red wash ·
  P2 scrambles decode <=0.4s (12f), held frames OCR-clean, garble mid-transition only ·
  P3 F2 phone card prefilled (typewriter + DM-reply rows from ~0.6-1.2s), F3 maroon
  world filled (pixel grid + [SAME]/[CHANGE] chips from frame 1) ·
  P4 karaoke plate dark+white on light worlds · P5 quote/graph margins + labels legible
- M4 regression guard [proven r2 | v39.1 r3]: 0 regressions; hook/F2-fill/F3-fill
  axes improved; outro EKKO CAST clean

## v41 cinematic car reel — Porsche 911 GT3 (PHASE 41)
- master 13.035s 720x1280@30 `sha256:f762af987f0e7e03` · Remotion 4.0.547
- source: 13.02s b-roll, 11 native cuts used AS the beat grid; no speech -> no karaoke
- graphics: GT3 kinetic lockup hook, PORSCHE 911 GT3 name card, leader-line spec
  chips (0-100 3.4S / 4.0L FLAT-6 / 20"21" FORGED / 318 KM/H — all Porsche.com-verified;
  hp omitted generation-ambiguous), rpm odometer roll 6,500->9,000 + REDLINE,
  NATURALLY ASPIRATED tape, frozen-frame loop-hold outro
- loudness MEASURED: **I=-14.0 LUFS / TP=-3.4 dBFS** (contract met)
- blind motion-aware critic (independent subagent): r1 7.0 -> r2 7.0 (stop-loss);
  r2 blockers fixed + measured: loop-hold luma 8.7 -> 102.2 (frozen frame-0),
  camera easing ease-out, chips 20->24px, grain 0.05->0.10, vignette 0.30->0.36;
  "foley late" traced to SOURCE audio (its own LF peaks sit cut+5-7f — measured
  identical on raw clip); OWNER eyeball decides post/iterate
- evidence: v41_contact_sheet, v41_crops_board (8 decoded crops), guard pairs
  [v39 vocabulary | v41 vocabulary] (out/p41 boards + download/v41_master.mp4)
