# GENRE INDEX — the order form

**How to order an edit: attach the source footage + say the genre keyword. The agent
loads the matching preset (below), applies the M4 no-regress guard + evidence-or-invalid
acceptance, renders with the locked engine (Remotion 4.0.547 local, chunked), and
delivers the master via Telegram LIVE with caption "Test Edit Skill".**

Engine lock (all genres): `npx remotion render src/index.ts <Comp> out.mp4 --codec h264
--crf 18 --concurrency 2` — Remotion local is the ONLY render engine; PIL/ffmpeg decode is
evidence-crop tooling only; Remotion failure → log + fix + retry once, then BLOCKER report
(never a silent engine swap). Every report states the actual engine command + version.

| genre keyword | version | preset | palette | signature elements | loudness target | guard |
|---|---|---|---|---|---|---|
| `mv` (music video) | **v36** | `presets/v36_baseline.json` | B&W-graded footage + single volt accent world | karaoke active-word captions, pseudo-UI (tap/comment/notification/heart), zoom-through shrink-to-card, polaroid live-card, kinetic lockups, counters/odometer, starburst diagrams, listicle UI, invert bite accent | −14 ±0.5 LUFS, TP ≤ −1.5 (measured on master) | v36 floor: side-by-side motion-language ≥ 8/10; V1–V7 visual fixes; B1–B10 ledger |
| `podcast-clean` (talking head) | **v37** | `presets/v37_talkinghead_baseline.json` | clean single-accent on natural footage | cold-open hook reorder, karaoke volt system, lower-third cards, quote cards (transcript-only), beat-grid cuts on speech, auto-fit captions | −14 ±0.5 LUFS, TP ≤ −1.5 (v37 measured −14.5 / TP −1.7) | critic ≥ 8; face-safe tape rule; no invented identity |
| `ref-pixel-worlds` | **v39** | `presets/v39_refstyle_baseline.json` | pixel/retro world palettes per reference family | pixel-grid canvases, halftone/retro overlays, ref-style scene grammar from proven families | −14 ±0.5 LUFS, TP ≤ −1.5 (v39.1 measured −13.7 / TP −2.4) | M4 no-regress; [ref\|proven\|new] sheets per family |
| `car` / `product-cinematic` | **v43-car** | `presets/v43_car_darkneon_baseline.json` | restrained dark-neon; blacks 8–12 IRE; single car-red accent | cold-open detail, beat cuts + 0.5x/1.5x eased speed-ramps, shape match-cuts, short whips (≤6f), badge/wheel/headlight subtle glow (bloom r≤8px i≤0.5), spec callouts with leader-lines + odometer rpm, lower-third badge, loop + text outro, wheel-ring 2–3px a≤0.6, grain ≤0.06 vignette ≤0.3 | −14 ±0.5 LUFS, TP ≤ −1.5 (v43 measured −13.9 / TP −3.8) | R1–R6 restraint census; critic ≥ 8 (v43 = 8.7); evidence crops per claim |
| `testimonial` / `personal-brand` | **v43-volt** (F15) | `presets/v43_volt_personalbrand_baseline.json` | off-white grid canvas + single VOLT accent + black cards; pink/magenta only in IG avatar-ring gradient | E1 pixel-confetti volt burst + 2-line VOLT lockup; E2 IG profile card over blurred footage (focus-pull) + volt halftone dot-grid; E3 zoom-through to rounded-rect card on white grid; E4 white-canvas avatar-ring + sparkle listicle (active word VOLT + glow); E5 floating black stat-cards with DOF parallax; bold sans + serif-italic accents; volt tape/underline | −14 ±0.5 LUFS, TP ≤ −1.5 (v43 measured −14.3 / TP −1.6) | identity: never invent handle/stats (omit fields); bio/niche verbatim from transcript; quote-card transcript-only; V5-TAPE face-safe rule (v44 audit: 0 violations); v45 platform-safe polish (layout-as-data `layouts/volt_layout.json`, `--target=ig|shorts|tiktok`, layout assert 13 checks / 0 violations) |

| `volt-facecard` (personal-brand listicle) | **v47** | `presets/v47_volt_facecard_baseline.json` | off-white grid canvas + single VOLT accent; on bright outdoor footage: dark semi-transparent caption plates + white text (never volt glyphs on sky) | F1 ONE live rounded face-card per canvas scene (own bg kept, 52.8%W / min 40%W, 24px radius, +2° tilt, volt ring + 1px inner border, soft shadow) in band y62–89.5% of safe column x14.5–85.5%; nametag tape ON the card corner; F3 spring_pop entrance first, rows stagger 0.8s each answered by nod 1.0→1.03 + 10px lean + volt sparkle-trail; F2 feathered cutout ONLY as collision fallback | −14 ±0.5 LUFS, TP ≤ −1.5 (v47 measured −14.3 / TP −1.6, v46 audio stream copied) | F1 single face element / never two copies; F5 no-regress v45 bands + v46 BF fill y65–89.5% empty≤10%; layout assert 14/14; guard [v45\|v46\|v47] |

## Cross-genre rules (all rows)

- **V5-TAPE face-safe rule** — in ALL styles, tape/lockup/keyword bars NEVER cross
  eyes/face: measure the face bbox per frame (rembg/mediapipe/cv2 cascade), assert zero
  overlap, place the bar above head-top (with margin) or below chin. Registered in both
  v43 presets; v44 patch is the worked example (before/after crops in
  `download/v44_evidence/`).
- **Quote-card transcript-only** — quote cards may show text present in the
  transcript/ASR only; never invented quotes.
- **Identity truth** — handle/follower counts/verified badges only when owner-provided
  or verifiable; otherwise omit the field and keep the card shape.
- **Evidence-or-invalid** — every claimed fix/pass ships a decoded-frame crop from the
  delivered master; a claim without a crop is invalid. Contact sheet (1 frame/scene) +
  master shipped; blind motion-aware critic ≥ 8/10, stop-loss 2 rounds, owner eyeballs
  and decides.
- **M4 no-regress** — additive-only: a new render must not regress the v36 floor or its
  own registered baseline.

| `vlog-walk` (F18 outdoor walking selfie) | **v51** | `presets/f18_vlogwalk_baseline.json` | stabilized handheld look + dark plates white text on live footage (volt never on sky) + v47 face-card canvas scenes; STYLE VARIETY: 2 style options offered upfront (A=volt facecard, B=v39 ref-pixel-worlds) | vidstab + wind-denoise + highlight roll-off + face-track reframe (eye line 33.6%); F1 card-window crop solved from measured face envelope (strip detector + 4% pad assert); F2 mode runs >=75f + zoom-through/crossfade switches; F3 dense landing (geometric union empty <=10%, loop seam MAD <=2); F4 voice presence EQ + de-ess + 2:1 glue (delta -0.1 LU) | −14 ±0.5 LUFS, TP ≤ −1.5 TRUE peak post-AAC (v51A −13.9/−2.2, v51B −13.9/−2.1) | dynamic face keep-out wins over fixed bands; assert 28/28 + 29/29; mog 6/6 both; R1 music CC-BY credit line M6; PL1-PL8 encoded |

| `raw-walk` (F19 footage-first emotional monologue) | **v52** | `presets/v52_rawwalk_baseline.json` | NO canvas at all — footage + minimal type: white captions + soft shadow, white slams over footage dimmed 40%, natural autumn grade | W1 ≥90% live footage (v52 = 96.3%, zero canvas hits); W2 single-line ≤7-word captions y62-74% (face keep-out wins, text below chin box 833), ≤1 soft-volt highlight/line (anti-spam cap), serif-italic ≤2; W3 ≤2 emotional slams on dimmed footage placed BELOW the face (V5-TAPE wins over centering), 0.8s fades; W4 cold-open replay ≤2s as ONE top title (no plate stack); W5 handheld kept (walk bob preserved), 1-2 chin-anchored punch-ins 1.0→1.12, no whips, cuts only at speech pauses; W6 ambient gated to −20..-24dB under voice in gaps + very-subtle piano bed −18dB (R1 CC-BY) or NONE; W7 natural grade, no extra LUT; W8 fade 0.6s → ONE white line + optional handle | −14 ±0.5 LUFS, TP ≤ −1.5 TRUE peak post-AAC (v52 measured −13.9 / −2.3) | STYLE-FIT GATE runs FIRST (G1-G4); layout assert 11/11 incl. band-scoped caption detect + face-overlap test + seam-vs-motion-baseline; mog 6/6 (G1 adapted to F19 grammar); critic FIT axis ≥8 required (v52 FIT 9); guard [v51A\|v52]; useCurrentFrame inside Sequence children (frame-context rule) |


| `talking-head-plate` (indoor sofa opinion monologue) | **v55** | `presets/v55_talkinghead_baseline.json` | v37-clean natural footage + single RED accent; v53 permanent rule: dark semi-transparent rounded caption plates (rgba(10,10,12,0.55) r18) in measured band | M0 usage-intent query FIRST (permanent STEP); G1-G4 style-fit gate; 8 single-line <=7w cues below measured chin, karaoke active word RED #E02020, pseudo-UI only where transcript supports; hook = replay of strongest spoken line (<=2s) as ONE plate title BELOW face when face is centered (V5-TAPE wins over top placement); exactly 1 emphasis moment dim 40% face-safe; no punches without a music grid; M8 ambient-first music (HIT/PAD/swell, no continuous bed on intimate tone) | −14 ±0.5 LUFS, TP ≤ −1.5 TRUE peak post-AAC (v55 measured −13.9 / −2.3) | layout assert 11/11 incl. plate-dark-bg detect + face-overlap + seam-distribution gate (≥5% natural frames above seam MAD) + frame-exact source continuity; mog 6/6 (talking-head grammar); critic FIT 9; guard [v37\|v55]; M0=multi -> R1 only; first docs/MUSIC_PLACEMENT.md entries |

### Style variety rule (registered from PHASE 51)

- **F5-51 STYLE VARIETY (permanent)** — every future edit offers 2 style options
  UPFRONT (owner picks, or default A + second style B rendered for comparison).
  Variant B reuses the SAME footage/words/timeline with a second GENRE_INDEX style
  (default = v39 ref-pixel worlds) and passes the SAME face-safe/layout/loudness gates.

### Style-fit gate (registered from PHASE 52, permanent — runs BEFORE style choice)

- **G1 CLASSIFY the footage first** (measure, never guess): camera-motion magnitude
  (optical flow px/frame), bg motion (sky/band flow), framing stability (face-envelope
  variance + flow jitter vs drift), ambient level (speech-masked RMS: wind/steps/room),
  transcript tone (emotional/supportive vs promo/hype vs educational), setting
  (studio-static / outdoor-handheld / b-roll / product). Numbers logged to
  `pXX_g1_classify.json` per edit.
- **G2 MAP measurements → style**: static-studio + promo/testimonial → v47-volt-facecard;
  handheld-outdoor + emotional/supportive monologue → **F19 raw-walk**; product/b-roll →
  v43-car; MV/music → v36; explainer topic → F16/F17; ref-pixel request → v39. Output a
  fit-score 0–10 per candidate style WITH a one-line reason (mechanics alone never
  justify a fit score).
- **G3 warn-once** — if the owner-requested style scores <6 fit: WARN ONCE with the
  measured reason + propose the best-fit style; then FOLLOW the owner's final choice
  (owner eyeball = final).
- **G4 CRITIC FIT axis** — the blind critic gains a FIT axis: "does the style serve THIS
  footage's emotion/purpose?" scored against genre references. A mechanics-only 10/10
  is NOT acceptance while FIT < 8. Worked example: v51 volt-facecard on the outdoor
  support monologue = mechanics 9–10/10, FIT 4/10 → documented MISMATCH, re-edited as
  v52 F19 raw-walk.


### Face-card rules (F1–F5, registered from PHASE 47)

- **F1 one face element** — per canvas scene exactly ONE face element: the live rounded
  card by default. Never a static mini-card AND a cutout AND a chip at once. The card
  keeps its own live background (bg-removal pasted look REJECTED by owner 2026-11-30).
- **F2 grounded fallback** — cutout path only when the card collides with list rows:
  2–3px feathered matte + alpha-levels, alpha_composite soft contact shadow ellipse,
  body may overflow the bottom edge (no hard waist cut line / rectangular border).
  Card path grounding: soft shadow + rounded corners + 1px inner border; live speaking
  motion inside so it reads as a window, not a sticker.
- **F3 interaction sync** — face element enters first (spring_pop), THEN presents rows;
  each row pop (stagger 0.8s) is answered by nod scale 1.0→1.03 or 8–12px parallax lean
  toward that row + a volt sparkle-trail from the face element to the measured row dot.
- **F4 nametag placement** — "FROM THE EDIT DESK" tape always OVERLAPS the face element's
  corner; never floating on blank canvas.
- **F5 no-regress** — hook band, face-center zoom card, sharp pills, black-on-volt, L2
  pace, BF fill band y65–89.5% (empty ≤10%), deep-bottom keep-out y≥89.5% all kept.
- **STEP R reverse-motion** — when the owner asks for an exact motion: reanimate-grade
  reference → frame-pair delta report (px/deg) → curves PORTED into Remotion components
  (never run as an external engine); motionmaxxing 12 measured eases as polish vocabulary.
- **Genre bank (docs-only, on-demand render)** — F16 animated story shorts
  (claude-animated-shorts, MIT), F17 stickman explainer (stickman-skill + stickman-video-
  director, MIT; Kokoro = TTS option, not an engine). three.js only INSIDE Remotion.

### M8 music placement intelligence + M0 usage-intent (registered from PHASE 55, permanent)

- **M0 USAGE INTENT QUERY runs FIRST** (before music selection): ask owner
  YouTube / IG-FB / TikTok / multi / personal-offline / other; store in
  `music_manifest.json`; multi = strictest denominator (R1 only).
- **M8-P1/P2 segment map**: split via ASR pauses + tone keywords + RMS/pitch variance;
  per segment decide MUSIC ON / OFF / HIT with levels (intimate confession -> OFF;
  hook -> HIT then OFF if intimate; b-roll -> bed -14..-18; outro -> swell+hit+1.2s fade).
- **P4 artifacts**: music_map.json + manifest + duck spectrogram + timeline diagram ship
  with every edit; **P5 learning**: owner verdicts append to docs/MUSIC_PLACEMENT.md.
- **M5/M6**: manifest carries license/tier/attribution/sha/usage_intent; CC-BY credit
  line ships in the Telegram caption.


| `event-interview` (F20 era, multi-cam stage) | **v56** | `presets/v56_event_interview_baseline.json` | dark stage grade untouched + single RED accent (tie-matched); v53 dark rounded karaoke plates in measured band y810-989 | R1 rights flag warn-once + manifest ack; R2 no names (spoken name only as transcript caption); hook = strongest single-shot quote replay 96f as ONE plate below face (cap-override logged); 25 DP-chunked cues <=7w karaoke RED; 2 dim-40% slams; 1.0->1.08 punch-ins on the 4 non-A-cam cutaways; venue-adaptive per-run gap gating to -22dB (raw -4.6dB venue); SOFT BED 'Life of Riley' -18dB ducked -23.5 (owner Q3=2) + HIT hook/end; end card ONE white line transcript-only | −14 ±0.5 LUFS, TP ≤ −1.5 TRUE peak post-AAC (v56 measured −14.0 / −2.3) | layout assert 11/11 (A) + 12/12 (B incl. F20 S8 stat overlays on transcript numbers 36/15/2); mog 6/6 event grammar; critic 9 / FIT 9; guard [v37\|v56]; evidence crops per claim incl. mandatory visual-review crops for haar false-locks; owner eyeball FINAL. **v56.1 owner micro-fixes (PHASE 57 STEP 0, audio untouched): hook plate 'THIS IS IKER.' + subline ≤6 words; +1px lighter border on plates over the 2 dark cutaways; watermark kept; chunk-3 byte-reuse f-diff 0.00** |

| `tech-talking-head / screen-demo` (F21, EDIT#6) | **v69** (v66 F22 + PRO suite v1+v2 = tech-demo floor) | `presets/v69_prosuite2_baseline.json` (extends v68 `presets/v68_techdemo_prosuite_baseline.json`; recipe = v57.1 verbatim) (recipe = v57.1 `presets/v57_techdemo_baseline.json` verbatim) | source teal-orange grade kept (NO extra LUT) + single ORANGE accent #E8833A (phone-matched); v53 dark rounded karaoke plates; dynamic keep-outs win over the fixed band | R1 rights flag for third-party content INSIDE the phone screen (warn-once + ack); R2 never auto-name screen people; D1 screen module (corner-pin -> perspective unwrap -> LANCZOS 960x440 + unsharp -> ONE homography matrix3d insert inside bezel, 3px inset, 1px border + glow, date-stamp tape); D2 gesture-sync height lines at measured hand heights (mediapipe tasks API), transcript-fragment labels, spring_pop; D3 transcript-named props only (v57: zero, logged); D5 hook = phone-reveal 48f + ONE plate (<=2s hard); D6 subtle bed 'Wallpaper' CC-BY -26 ducked -32, HITs onset-aligned (cold open/demo reveal/end card), emotion drop, room tone preserved; D7 transcript-only end card 72f; fps 24 (23.976 source) | −14 ±0.5 LUFS, TP ≤ −1.5 TRUE peak post-AAC (v57 measured −14.3 / −1.6) | layout assert (band + dynamic keep-outs + insert-live HF check + border + tape + gesture-sync ±60px + karaoke orange + R1/R2 text-level); mog 6/6 v57 grammar; critic mechanics 9 / FIT 9; guard [v56\|v57]; variant B requires REAL numbers/specs (referential words don't qualify — logged); owner eyeball FINAL |

### F20 EXPAND (registered from PHASE 56 — full PDF style catalog, permanent)

- **docs/F20_STYLE_MENU.md v2** = 54 styles (S1-S18 stable from v1 recipes, cards 7-24;
  S19-S54 new from catalog cards 25-60). Source: owner-supplied salitricks PDF — recipe
  reference ONLY, 0 thumbnails copied as assets (all implementations procedural).

- **COVERAGE MAP (wide-spectrum)**: science/bio -> body-glow, earth-layers, cosmic-scale;
  product/tech -> exploded-parts, turntable, blueprint, glass-icons; data/finance ->
  data-city, size-row, toy-box-bars; geo/history -> low-poly-atlas, globe-routes (histmap
  F12 sibling); edu/explainer -> cartoon-infographic, whiteboard, paper-craft; kids ->
  claymation, paper-craft, cartoon; retro/gaming -> neon-grid; UI/app -> isometric-cutaway,
  glass-icons. Full table in F20_STYLE_MENU.md.
- **X6 coupling**: rows for explainer / edu / science / product / finance / kids genres ->
  "F20 catalog (propose 3 via coverage map)". When the owner orders those genres WITHOUT a
  style: propose top-3 fits numbered in plain language; owner picks or AUTO with logged reason.
- Worked example: EDIT#5 variant B stat overlays (36 / 15 / 2 o'clock) built from the
  data/finance row (S8 data-city adaptation), transcript-only labels.

### v57.1 CREATIVE PASS note (PHASE 58 — tech-demo now includes C2/C3/C4 by default)

- **GENRE INDEX NOTE**: every future tech/screen-demo edit (and any static talking-head)
  ships with the CREATIVITY PROTOCOL C1-C7 layer by default: C2 zoom grammar
  (chin-anchored per-section drift + accent-word snap punches + zoom-out resets, TOTAL
  scale clamped 1.20), C3 transcript-fragment card drops (measured face/zoom clearance),
  C4 section transitions (mask-wipe via the phone screen at demo enter/exit; whip/
  blur-dip at other boundaries; plain cuts inside sections), C1 density assert
  (>= 12 events/min from the baked events manifest), C5 ideas_log.json, PL9 measured
  end-card auto-fit. Audio untouched -> NO cuts / NO speed ramps (lip-sync lock).
- **v57.1 measured**: 33 events / 91.0s = 21.8 events/min; SIFT scale probes 8/8 on the
  zoom map; assert 19/19 PASS; mog 6/6; critic mechanics 9 / FIT 9; loudness identical
  to v57 (-14.3 / -1.6 post-AAC, audio stream-copied). Guard [v57|v57.1]. Evidence:
  `download/v57.1_evidence/`. Render source mirrored to `components/p58-render/`.


### Per-genre look trims (registered from PHASE 60, GRADE-RESCUE G10)

- **podcast / interview**: warm-neutral grade trim (R-B target +0.10), dark rounded
  caption plates, single warm accent, bed intro/outro default.
- **mv / performance / artist-reel**: format bank 36 (propose 3 fits per beat);
  F-B4 flash cap (<3 flashes/sec); F-B5 beat sync (librosa onsets logged).
- **tech / screen-demo**: existing tech look (option 7) unchanged.
- **car**: dark-neon blacks 8-12 IRE. **raw-walk**: natural autumn.

### outputs/ archive = source ladder L0 (registered from PHASE 60-R3, A1-A6)

- Every shipped master lands in `outputs/` with an INDEX row {file, sha256, date,
  genre preset, variant, loudness, TG msg id, source ref, owner verdict}; the row is
  the L0 rung of the source ladder (local `download/` dirs are working copies, the
  archive is what survives FIFO). Loudness/variant metadata travels in the row so any
  past master can be re-served as a style reference without re-measuring. Cap 4 FIFO;
  >95MB masters get a crf21 720p archive copy (A3). First row: v60_yt_podcast_master.mp4
  (2026-12-05, v37-clean podcast, A, -14.5/-1.7, TG 1051, PENDING).


### hybrid-3D (registered from PHASE 63 — F23 optional 3D layer)

- **hybrid-3D** = any registered genre + explicit owner request "F23" / "3D cinematic".
  Remotion stays PRIMARY (90%); Blender 4.3.2 Cycles renders F23.1 moves (orbit/bullet-time/
  dolly-zoom/crane) for 2-3s clips, ffmpeg-concat'd at boundaries. Preset
  presets/v63_hybrid_baseline.json; docs/F23_BLENDER_CINEMATIC.md. Guards: engine split
  logged in the outputs/ INDEX verdict (A8); Blender windows only in non-speech spans;
  fidelity tier per scene (never claim 3D for 2.5D); fallback Remotion 2.5D (Tier-3).
  Worked example: v60-hybrid (podcast-clean + F23) — critic 8.95, assert 14/14,
  loudness -14.5/-1.6.


### hybrid-3D EXACT (registered from PHASE 64 — v64 TRUE 3D tier)
- **hybrid-3D EXACT** = hybrid-3D where every F23 element is real extruded/beveled geometry
  (title/end-card/lower-thirds/sting) + true-3D environment orbit/dolly-zoom/bullet-time;
  subject plates honestly logged. Source ladder: L0 owner video -> F23 EXACT 3D layer.
- v64 evidence: blender wall 8953s, mog 6/6, critic 7.6, FIT 9.0.

### v66 F22 note (PHASE 66 - tech/screen-demo now includes the F22 cinematic layer by default)

- **F22 2.5D hero moves** (max 3, 2-4s each, Murch-scored, tier EXACT-2.5D) = the default
  cinematic layer for the tech/screen-demo genre (and MV-family genres on request):
  counter-zoom dolly / crash-zoom snap on accent words / orbit-parallax on depth-split
  planes (rembg isnet-general-use + flood-fill matte; TELEA+blur bg plate; fg RGB =
  original pixels). Curves precomputed + asserted per frame; C2 face-scale clamp 1.20
  respected on the fg path; captions/cards fixed comp space (B1/B2/B8 untouched).
- **Blender/OH paths closed**: OpenHiggsfield REJECTED (license unresolved + zero free
  models, docs/OPENHIGGSFIELD_EVAL.md); Blender CPU DIY FROZEN (v63/v64 quarantined).
- v66 measured: 91.0s master, loudness -14.3/-1.6 post-AAC (mix57 bit-exact), asserts
  15/15 (B1-B8 + C1/C2 + mog G0-G5), events/min 23.74 incl. F22. Guard [v57.1|v66].
  Render source mirrored to `components/p66-render/`.

### v68 PRO EDIT SUITE note (PHASE 68 — tech/screen-demo default floor raised again)
- **tech/screen-demo now ships the PRO suite ON TOP of the v66 F22 layer** (v68 baseline):
  license-logged SFX bank (components/sfx-bank, density 1-3 owner-controlled, placements
  per S1.3; ambient REMOVED per owner lock), GUARDED kinetic typography (K1-K5: max 3
  Murch-scored words; scale<=1.15, rotate<=3deg, bounce spring; genre-locked), per-genre
  VFX (V1-V6: grain<=0.06 tech ON; chromatic aberration <=1.5px on fast-motion windows
  only; flare/leaks/vignette genre-gated OFF for tech), story auto-rhythm (ST1-ST4:
  hook/problem/solution/cta + per-section music levels), mind-map graphics (M9: trigger
  = causal/hierarchical cluster; fired on v68 solution chain -> 4-node right-rail map,
  face-safe 22px), typewriter end card (T10), dual output P6 (HQ master + <10MB preview).
- Platform variants: owner default PERSONAL (locked) -> master only; P5 rotation
  animation only when a 16:9 target is selected.
- v68 measured: 91.008s master, loudness -14.0/-1.6 post-AAC (SFX layer + two-pass
  loudnorm), asserts 21/21 (B1-B8 + C1/C2 + mog + K/T10/V1/V4/S1/M9/O), events/min
  23.74 incl F22. Guard [v66|v68]. Preset presets/v68_techdemo_prosuite_baseline.json.
- **Slash hooks live**: /auto_edit /stickman /stickman-art /stickman-handwrite /volt
  /podcast /event /walk /tech /car /mv /explainer /infographic (SKILL.md PHASE 68 H1-H3).

### v69 PRO EDIT SUITE v2 note (PHASE 69 — tech/screen-demo floor raised again)
- **tech/screen-demo now ships PRO SUITE v2 on top of the v68 floor** (v69 baseline):
  - **A1 beat-sync**: librosa beat grid; SFX/kinetic pops snap to nearest beat within ±80ms;
    sentence-start rule WINS (Murch emotion>rhythm); locked cuts carry sync via SFX/hits;
    voice NEVER stretched. Every event ships {event, beat_t, delta_ms} or a logged no-snap reason.
  - **A2 smart ducking**: envelope-follower sidechain (attack 100ms / release 350ms / depth 16dB,
    rises toward −8dB in gaps >0.8s, end-card swell −8dB, outro fade); SFX bus separate; envelope
    plot shipped as evidence.
  - **A3 NR**: afftdn tuned to the measured noise floor (presence 2–5kHz kept, delta 0.19dB);
    **A4 de-reverb**: RT60-proxy gated — skipped when no echo (dry studio voice, logged).
  - **A5 loudness**: I=−14±0.5 LUFS, TP≤−1.5 measured POST-AAC (alimiter peak-shave `level=disabled`
    fixes AAC overshoot on SFX transients without touching I).
  - **MO1 true motion blur**: directional blur proportional to layer VELOCITY (180°-shutter equiv,
    std=0.45·speed cap 6px, angle from atan2) on F22 moves + whips ONLY; captions/cards/face-at-rest
    NEVER blurred (outside the blur wrappers; static-text Laplacian assert at whip frames).
  - **MO2 auto-reframe** (registered, reusable `scripts/autoreframe69.py`): 16:9↔9:16 smoothed
    face-track pan, eyes upper-third, jitter ≤2px/f, P5 rotate-phone intro — applied ONLY on
    owner request (PERSONAL platform lock).
  - **TX1 text-anim library** (`components/p69-render/textanim.tsx`): fade/slide/bounce/elastic/
    typewriter, genre-guarded (K3/K4), max 2 new anims/video, karaoke UNCHANGED. v69 uses elastic
    (mind-map center node) + bounce (end-card final glyph). FINDING: v68's final-char pop was dead
    code (char-index vs non-space-ordinal base) — fixed in v69, proven by zoned-diff asserts.
  - **TX2 FA/EN**: Vazirmatn + RTL + ZWNJ + PL9 auto-fit + contrast ≥4.5:1 (probe still shipped);
    burned-FA variant only on explicit owner yes; else FA .srt delivered for testing.
  - **TX3 SRT/VTT export**: whisperX/EDL word-ts → cues ≤7 words / ≤2.5s; v69_en.srt + v69_en.vtt
    + v69_fa.srt; cue-sync median 11.7ms vs ASR cross-check (limit 100ms).
  - **DL1 thumbnails**: 3 auto-picked candidates (face Laplacian + eyes-open + thirds + scene
    bonus) with hook-text overlay (PL9 auto-fit), 1080x1920 + 1280x720 each; owner picks later.
  - **DL2 platform profiles** (`presets/encoding_profiles.json`): PERSONAL default = master crf18 +
    preview crf31 480x854 <10MB; IG/YT-Shorts/TikTok variants rendered only on request.
- v69 measured: 91.008s master 720x1280@24 (27MB), preview 4.08MB; loudness −14.0/−1.5 POST-AAC;
  asserts 37/37 decoded from master (inherited G/C/B/M4/V/T10 + MO1 + TX1 + A1–A5 + TX2 + TX3);
  guard [v66|v68|v69] — outside declared windows v69 = v68 at the ~1.0 rasterizer floor; zoned
  signals whip 3.69 / elastic 5.34 / bounce 1.01. Preset `presets/v69_prosuite2_baseline.json`;
  render source mirrored to `components/p69-render/Event69.tsx`.

### v70 OG poster note (PHASE 70 — tech/screen-demo ships with an OG poster head by default)
- **GENRE INDEX NOTE**: tech/screen-demo masters now ship with N=1 OG-poster head frames
  (owner knob 1..3) + poster export set (720x1280/1080x1920/1200x630). Poster built per
  docs/THUMB_CTR_DESIGN.md; head-pad + probe rules in components/og-poster-frame/.
  A5 loudness is re-measured POST-AAC on the PADDED master (pad shifts AAC encoder state).
  Also carries the v70 verdict fix pattern: verdict nit on a single transition = composition-
  level override + segment splice (re-render only the affected chunk; reuse the rest).
