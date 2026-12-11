## PHASE 51 (2026-12-01) — v51 fix pass (F1-F5) + variants
- Lesson: card-window assert must detect LETTERBOX STRIPS, not total dark pixels -
  the speaker's dark hair counts as ~3% "black" but no strips; strip = >=6 consecutive
  rows/cols >85% black. Haar chin boxes include beards (~24px below the chin line).
- Lesson: canvas scenes appearing at opacity 1 read as hard cuts in frame-pair MAD
  even under a zoom-through wrapper; 12f crossfade entry spreads the swap (max/sum
  0.81 -> pass). The loop reveal must be a SIBLING of the faded outro root - nested
  inside it the last frame goes black (seam MAD 106).
- Lesson: wave.writeframes(float_array) silently doubles the PCM file (4 bytes/sample)
  -> every loudness number becomes garbage (TP +4dB). int16.tobytes() only.
- Lesson: hot electronic beds (Wallpaper rms 0.24) overshoot +1.2dB true peak after
  AAC; PL1 ceiling must be per-track (-2.16dBFS default, -4.5dBFS for hot beds).
- Lesson: geometric union (v46 method) on the safe column is the proven empty-ratio
  metric; decoded pixel-diff vs grid canvas reads ~76% "empty" for the same frame.
- ROTATE tokens after session (standing rule).
## PHASE 50 (2026-11-30) — v50 EDIT#3 outdoor walk + music module
- Lesson: on speech-heavy mixes ffmpeg loudnorm undershoots >2 LU even compensated; alimiter
  misses true peaks; acompressor options are LINEAR (threshold/makeup) not dB. Winning chain:
  numpy gain + tanh-knee limiter capped at -2.16dBFS SAMPLE ceiling (true peak lands <=-1.5),
  verified with ebur128 peak=true post-AAC.
- Lesson: dynamic face keep-out beats fixed layout bands on live selfie footage (head-top
  min 19.5% breaks the y14-22% hook band) - measure per frame, place plates around the face.
- Lesson: cv2 random seeks can silently return None -> sequential stream for frame audits.
- Lesson: card-window crop math = visible source region [crop.x, crop.x + cardW/scale_in];
  selfie close-ups need scale_in < 1 or the window shows sky instead of the speaker.
- ROTATE tokens after session (standing rule).
## PHASE 47 (2026-11-30) — v47 face-card system + STEP R bank (backfill at Ph50 STEP 0)
- Owner verdict: bg-removed cutouts read as "pasted" — F1 now defaults to ONE live rounded
  card (own bg, window feel). Cutout demoted to collision fallback (F2).
- Lesson: two face copies (static card + cutout + chip) was the real "fake" driver; one
  grounded element beats three decorative ones.
- Lesson: segment-render (f451-651, f979-1176) + stream-copy audio keeps loudness byte-
  identical (-14.3/-1.6) — splice guard MADs at natural scene changes only.
- STEP R: reanimate + motionmaxxing graded A/A, banked docs-only (scripts/network denied);
  reverse-motion = port curves into Remotion + frame-pair delta report, never external engine.
- Genre bank F16/F17 docs-only; three.js only inside Remotion; Kokoro = TTS option.
## PHASE 43 (2026-11-30) — two edits + pair libraries
- Two-edit phase: Porsche 911 GT3 (repo-stored raw reused, restrained dark-neon per
  R1-R6; speed ramps 0.5x/1.5x via per-segment Remotion Sequences — startFrom maps
  1:1 only inside per-seg Sequences, NOT on a global timeline) and grey-sweat
  talk-head in learned F15 VOLT style (real isnet avatar; NO invented identity data —
  card keeps shape with transcript-only niche/bio).
- F15 style trigger added to SKILL.md (single-speaker personal-brand/agency/hiring
  promo => volt personal-brand). Floor preset registered.
- L1-L4 prompt-video pair libraries banked with honest availability log (L4 blocked);
  prompts used as vocabulary only; replica tests passed with stop-loss 0.
- Lesson: ebur128 'Peak' is sample peak — loudnorm dynamic pass undershoots ~0.8 LU;
  compensate target then verify (volt: target -13.2 -> measured -14.3).
- Lesson: wheel-ring accent must be windowed to the correct seg index (segAt off-by-one
  silently draws on the wrong shot — QA stills caught it).
- ROTATE tokens after session (standing rule).

# HISTORY — edit-master-skill (Phase 31 boot; compiled from session history + repo truth)

Owner: Dani (GitHub **Dani-Devlop**) · Branch: main only · Tokens silent · MIT.
This file is the intent/lessons record. **Repo = code truth; chat = intent/lessons truth.**
Cross-checked against: CONTEXT.md, task.md, test-results/g25_full_gates.json, docs/OPS.md.

## 1. MISSION & GOALS
Build a general, free, MIT, open-source **universal viral video-editing skill** that ANY
AI agent (Claude/ChatGPT/Codex/Cursor/Gemini/plain chat) can load to produce premium
IG/YT-native edits. Goals:
(a) save time + premium quality + money (post/client-ready reels);
(b) free & open on GitHub;
(c) outputs that LOOK/FEEL like top IG/YT edits — playful, interactive, motion-rich,
enjoyable even when the topic is irrelevant;
(d) FULL AUTOMATION: agent detects song/genre/source, proposes style, asks only when
truly blocked;
(e) owner PC is WEAK, owner is NOT an editor — all heavy compute in the agent sandbox;
owner receives final MP4 + reports via Telegram (bot mystationZworkbot → chat 2040835005),
LIVE-only, NO scheduler;
(f) HONESTY: measured frame evidence, blind independent critic, no fake passes,
stop-loss 2 rounds then hybrid human-polish / executor-swap / owner decision.

## 2. PHASE ARC (Ph0 → Ph31, reconstructed from 31 commits + session history)
- **Ph0** Commit-signature policy: token lacks admin:gpg_key → intentional unsigned
  fallback (no badge, NEVER "Unverified"); badge audit after every push.
- **Ph1-7** Skill creation + publish: hook formulas (21 long + 26 short), 5-property
  scoring panel, EDLs, humanizer pass, caption linting, retention analysis, viral
  research; MIT; docs suite (WORKFLOWS/HOOKS/TOOLS/FAQ/EXAMPLES).
- **Ph8-12** Enforcement: unified renderer, gate-on-file, delivery lock, regression
  negatives, karaoke v2 (single active highlight + loop + spoken dim), hygiene
  (TEMP purged), chat-clean, no-scheduler.
- **Ph13-16** Leap: PRO presets, style-DNA, encyclopedia, self-critique, 20-pillar
  proof-first V0.
- **Ph17-19** Scene engine + adopted pro pipelines; **Ph18 FULL AUTOMATION song-ID**:
  WELCOME — IDK ft. Eminem, prod. J Dilla (verified again Ph31 by ASR).
- **Ph20** Visual truth: crop proofs decoded from the DELIVERED file, blind critic,
  clean sha; placeholder/watermark ban.
- **Ph21** Graphics-first; Blender headless attempt (bpy unavailable → honest fallback).
- **Ph22** Balance / semantics / color world / replica→8; B&W + single volt accent world.
- **Ph23** Living footage + video-in-card + density.
- **Ph24** IG-native: beat-lock, pseudo-UI, seamless loop, kinetic slams, idle motion,
  selective color, tight pacing, film texture.
- **Ph25** Frozen gate ledger (G1-G8/LF1-LF8/IG1-IG10/WC1-WC4) + binary B1-B6 +
  WC1-WC4 provided code + 10s showcase-first protocol + stop-loss (commit 348423f).
  v25 master rendered; blind critic honest NO-PASS (7.1→7.3 median vs 8.5 stretch;
  stop-loss honored, never faked).
- **Ph26** Fixes S1-S6 (labels off / palette lock / hook fit / de-crowd / light-phase
  density / shadow boost) + B7-B10 appended + DOC rebuild (de-GPG README, credits).
  v26 render HONESTLY BLOCKED on raw clip (YouTube bot-block, REF-TAG-A 403).
- **Ph27** Module-bank adoption (motion-skills, ghost 19 styles, 3dviz recipes,
  word-timed B-roll, face-track reframe, fallback engine, opsverify, vt_screen_check).
- **Ph28** OPS-RESTORE: config self-contained, Telegram LIVE (msgs 772-778); pending
  Ph27 commits LOST with sandbox purge (honest mark, no fake re-push); interim module
  tests regenerated (seed 26) + delivered; raw-clip ask sent.
- **Ph29-30** (purged-work phases, reconstructed from session digest): source ladder +
  fresh-URL protocol; execute-contract E1-E7; CONFIG-in-every-prompt rule.
- **Ph31 (THIS SESSION)** NEWSESSION: fresh source URL downloaded + ffprobe-verified
  (27.91s 720x900@30, h264+aac); lyric verified by ASR (exact hook line present);
  portable-path patches applied; asset regen from LIVE MV; v26 unblocked.

## 3. SUCCESSES (proven, evidence-backed)
karaoke v2 (single active highlight + loop + spoken dim); living full-bleed hook
occlusion (per-frame performer alpha, rembg/isnet); video-in-card (live frames,
never frozen); zoom-through SHRINK-to-tilted-card; pseudo-UI (comment/notification/
heart beats); semantic stickers; real PD painting polaroids; stakes odometer;
M1-M5 persp3d (honest substitute when bpy unavailable); onset-lock 100%; loop-sim
0.92-0.96; pacing ~1.4s median; frozen gate ledger + binary B1-B10; VT crop proofs
+ blind independent critic; security-graded adoption banks; opsverify ffmpeg contract;
vt_screen_check; Playwright fallback engine; face-track reframe; word-timed B-roll;
honest stop-loss; README/DOC rebuild (de-GPG, credits).

## 4. FAILURES + ROOT CAUSES (never repeat)
- Gate drift / renamed gates / fake "99% match" (self-referential scoring)
  → frozen ledger + blind critic + crop proofs from delivered file.
- Frozen-crop slideshow (method-swap cheated living footage) → LF1 motion quota +
  video-in-card (WC1).
- Internal spec labels burned into master → S1/B7 (labels QC-only + LABEL_LOG).
- Palette leaks (blue invert / green leaves / color cutouts) → S2/B8 (B&W cutouts,
  graded sources, volt-window census).
- Cropped hook "W E L C" → S3/B9 (hook fit ≤0.84W pre-camera; measured ≤0.92W
  + ≥8px clearance on decoded frames).
- Glyph crowding (notification over "stakes") → S4/B10 (collision census, 0 overlaps).
- Sparse light-phase + weak cutout shadow on white → S5/S6 (HERO cutouts ≥45%H,
  density census ≥8 elements, shadow_boost 1.7).
- Watermarked Alamy art → PD-only ban.
- Debug HUD in deliverable → banned.
- Announce-then-stop stalls (prose-only turns) → execute contract E1-E7.
- Sandbox purges losing tokens/raw clips/expired CDN links → CONFIG in every prompt
  + source ladder + fresh URL + KEEP-LIST + commit early/often.
- YouTube yt-dlp bot-block for source acquisition → owner-supplied CDN URL is the
  only sanctioned raw-MV channel (no silent substitution).

## 5. RULES LEARNED (operating contract)
CONFIG in every prompt; first output = tool call; continuous loop + watchdog +
heartbeat; NO scheduler/cron (inline step-boundary reports only); hygiene TEMP
/tmp/ems-work/<run>/ deleted after output; chat surface clean (no edit-*/TEMP);
badge Verified-or-none (unsigned fallback; NEVER Unverified); stop-loss 2 rounds
then hybrid/executor-swap; never substitute the master with stock/Mixkit footage;
report name = "edit-master-skill Progress Report"; tokens silent; only Dani-Devlop,
only main; task.md kept + committed; 20-block progress bar (5% per block).

## 6. CURRENT STATE AT PH31 BOOT
- In-repo gate truth: test-results/g25_full_gates.json (25/26 PASS, LF6
  replica-live open). Last in-repo master sha16: v24 9042d6886bdd6eff. v25/v26
  deliverables were external-only (purged) — honest gap, re-rendered this session.
- Remote main at Phase-26/28 head; Ph27 adopted banks lost with purge → re-adoption
  queued (Q3 of Ph31).
- Ph26 S1-S6 code layer present on main (wc25kit.py + render_t1_v25.py) and
  turnkey once the raw MV clip exists → **it now exists** (fresh CDN URL, verified).
- Ph31 additions: env-portable paths (renderlib REPO / prep MV / audio plan+wav),
  target_audio.wav regenerated from the live MV (48k stereo, 27.8s).

## 7. KNOWN FLAWS CARRIED INTO PH31
From v25 critic (honest): absolute aesthetic 7.3 median < 8.5 stretch bar (stretch,
not blocker). Ph26 fixes S1-S6 address the six concrete flaws (labels / palette /
hook fit / crowding / light-phase / shadows) and are exercised by B7-B10.

## 8. ACCEPTANCE PHILOSOPHY
PASS-to-post = binary **B1-B10 ALL YES** + IG-native match ≥70% (blind independent
critic x3, frames-only, absolute rubric). Absolute aesthetic 8.5 = STRETCH, never a
blocker; if unmet after the round → owner decision (post-as-is OR hybrid
human-polish). Frozen ledger G1-G8/LF1-LF8/IG1-IG10/WC1-WC4 IMMUTABLE. Loudness
-14±0.5 LUFS, TP ≤ -1.5. Delivery lock: gates measured on the final DECODED file,
sha-equal to the delivered file. No number without frame evidence.

## 9. TOOLSTACK (honest fallback log)
Proven pipeline: pure Python PIL/numpy canvas + ffmpeg assemble + librosa beat
analysis + rembg/isnet-general-use mattes + persp3d homography for M1-M5.
Available this session: ffmpeg, python3.12 (PIL/numpy/cv2/librosa), rembg+isnet
(installed at boot). Not available: Blender (bpy), Remotion, whisper,
fpcalc — optional engines with honest fallback logging per docs/OPS.md contract.

## 10. REFERENCES & CREDITS
YT: g9xoKm5DEeU, 7g9Qm1e00zU, sGt1ACELN4k, z6zkeILNHL8, AgUATWAOaKY, pwGeWRlrU10,
03BNd8ygnq8. IG: DgIBQu2IRM1, DfhJhfCj2su, DgCHM4NMgrv, DfuYIefNp_l, Dfj6Q5CDzhZ,
DfnCiOkRGOH, DexJ-qWiWdY. IG reference creators: @eightsenses.media, @keevinnlc,
@nikhilmotion.vlc, @sambee9991 (credited in README). Assets: Google Fonts
(Montserrat/Inter/Playfair/JetBrains Mono/Space Mono), Pexels/Pixabay/Mixkit/Coverr,
PD sources (Wikimedia/Met/Rijksmuseum). Song: WELCOME — IDK ft. Eminem, prod.
J Dilla (Ph18 ID; re-verified Ph31 via ASR).

## 11. OPS / HYGIENE CONTRACT
Telegram owner 2040835005 via bot mystationZworkbot, LIVE-only inline reports every
~30 min at step boundaries (NO scheduler). Milestones immediate; final report at end.
TEMP under /tmp/ems-work/<run>/ deleted after output; KEEP-LIST honored (masters +
proofs + verdicts + plans); chat surface clean; tokens silent; badge policy internal
(see docs/OPS.md); only Dani-Devlop, only main.

## PHASE 32-R2 (2026-11-28) — v26 residuals + adoption wave + preset reels + supercut v2
Owner directive: F1-F10 in one autonomous run. SOURCE MV CDN link expired (403) —
v26b re-render honestly blocked, owner asked once, queue continued per contract.
- F1 palette census: historical off-palette draw sites retired (scribble/playchip/
  lemon/hearts/numerals/confetti-yellow -> volt); B8 census extended with TARGETED
  windows + strict invert rule (monochrome negative + volt-negative H112-134 only).
- F2 shadow alpha discipline: Pillow RGBA draw overwrites pixel alpha (VERIFIED
  empirically: 60-alpha draw on opaque canvas -> alpha 60). Four sites patched to
  patch+alpha_composite (paste_person shadow, endcard WELCOME smear, ghost outline,
  dust specks). Root cause of the end-card white ghost smear.
- F3 hook: slam_text double-accumulated letter positions (ink 1014px vs plan 690px
  measured) -> natural advance + track; B9 extended with OCR legibility gate.
- F4 histmap adopted (EXACT copies + gotcha helpers + F12 family) + 7s replica PASS.
- F5 prompt bank: prompt-motion.com Cloudflare-hard-blocked (headless click attempted);
  archive.org unreachable -> 55-entry INTERNAL vocabulary bank, zero fabricated content.
- F6 15-repo checklist: 8 repos security-graded + banked (all MIT; 4 fetch scripts
  deny-listed; ghost-editor Mac renderer + scripts denied; 19-vs-7 style discrepancy
  logged); 3 SKIP (stack), 1 SKIP (GPU research), 2 reference-only.
- F7 generalized preset renderer -> 5 FULL genre reels (cars/fitness/education/
  branding/mindset) ALL gates PASS, delivered LIVE (msgs 805-809).
- F8 supercut v2 30.5s, -14.2 LUFS, loop-hold end card, per-segment census PASS (msg 811).
- F9 match% honestly PENDING (no reachable refs); self-critic x3 median 6.2 delivered.
- Lessons: (1) Pillow translucent-draw overwrite is a REAL failure class — patch+composite
  only; (2) sparse audio mixes cannot be loudnorm-ed to -14 within TP — build a dense bed;
  (3) palette census must be palette-WORLD-aware (volt vs histmap F12 families);
  (4) shell sessions in this sandbox may SIGKILL mid-command — commands must be
  idempotent/resumable and files verified in separate calls.

## PHASE 44 (2026-11-30) — V5-TAPE face-safe rule + v43 baselines + genre order form
- V5-TAPE: face bbox measured per frame; tape/lockup/keyword bars never cross eyes/face;
  assert zero overlap; place above head-top or below chin.
- v43-volt "GIVING VIRALIZED A GO" tape (41.0-43.63s) moved above head-top: only frames
  1215-1309 rebuilt in Remotion 4.0.547 (master passthrough + aligned source-pixel patch
  [identity grade verified] + repositioned tape); rest identical by construction; audio
  untouched; loudness re-measured unchanged (-14.3 LUFS / TP -1.6); full-master audit 180
  faces / 0 violations; before/after crops shipped (download/v44_evidence/).
- Registered `presets/v43_car_darkneon_baseline.json` + `presets/v43_volt_personalbrand_baseline.json`
  (Remotion 4.0.547; R1-R6; F15 E1-E5; quote-card transcript-only rule; face-safe tape rule);
  `docs/GENRE_INDEX.md` = genre order form (mv/podcast-clean/ref-pixel-worlds/car/product-cinematic/
  testimonial-personal-brand -> trigger keywords + palette + elements + loudness + guard);
  SKILL.md gained the genre-order flow + V5-TAPE rule (F15 trigger already registered PHASE 43).
- Honest notes: this session's worktree was stale at Phase 37 (sandbox recycle) — the
  GUARD floor was applied from presets/v36_baseline.json + SKILL.md, then reconciled with
  docs/PROVEN_RECIPE.md (on main since Phase 39 STEP 0) at rebase before push; no engine
  drift (all v44 rendering = Remotion 4.0.547 local, command+version logged). GitHub PAT
  and Telegram bot token were exposed in-session per owner note — rotation is
  owner-action (GitHub settings / @BotFather /revoke); local secret file purged at
  cleanup; repo secret-scanned before push.

## PHASE 45-R3 (2026-11-30) — v45 VOLT polish: real 2026 platform safe zones + pace + 5 owner fixes
- L1 layout-as-data: `layouts/volt_layout.json` encodes per-platform keep-outs/bands (IG default:
  top 0-14%, bottom 65-100%, caption band 52-64%, hook band 14-22%; Shorts 10/70/58-68;
  TikTok 12/72/60-70) from 2026 sources (Meta Creator Guide + ignitesocialmedia + lucidmedia +
  adkit + vervecreative + poster.ly + createcomfy + vidplate); render picks the preset via
  `--target=ig|shorts|tiktok`; geometry generator emits `volt_geometry.json` consumed by BOTH the
  component and the auditor (single source of truth, no drift).
- Face-safe resolution: this chest-up footage (measured chin 59-63%) cannot host a caption above
  the 65% line without a reframe — caption scenes get a measured punch-in (scale 1.16, anchored at
  the per-window chin, bottom edge pinned exactly) so the chin clears the caption band and the hair
  stays fully visible; punch eases out 750-756 (25.0-25.2s) right after the caption window, before
  the pills pop. Chin_out 707/730/735 vs caption-box top 751-752 (>=14px face margin kept).
- L2 pace: dim word-carousel KILLED -> one-line chunks (punctuation/gap split, 0.9s min-hold merge,
  <=6 words), active-word volt highlight, state change 3f; listicle stagger 0.8s/item, full-list
  hold 4.1/4.0s (>=1.5s), min shot 1.97s (>=1.2s); speaker audio never sped up (stream unchanged).
- L3: zoom-through crop anchored on the measured face bbox, FULL head+shoulders, card 403px =
  55.97%W (>=55%) at y 183 inside the safe column; "SINCE I STARTED..." tape slot below the card
  inside the column (was: half-face crop + tape in the UI minefield).
- L4: volt-on-white = BLACK text on volt tape everywhere (VIRALIZED/TRIPLED/MAKES SENSE keywords,
  outro GROWING); listicle block centered under the avatar-ring header, filled below with a sharp
  face-anchored footage mini-card + volt halftone panel + header strip; empty-in-safe-column
  16.4%/13.9% (<=20% target).
- L5: E5 backdrop blur REMOVED (footage sharp; Laplacian var 98.3 -> 372.5); 3 pill cards diagonal
  in wall space above/beside the head, bottoms <=446px vs face top 473px, inside the safe column,
  soft drop-shadow kept.
- Guard: M4 side-by-side [v44 | v45] at 11 matched timestamps (no axis regresses); layout assert
  13/13 PASS / 0 violations (keep-out volt-free on canvas scenes, caption band vs chin, face
  overlap 0 across 124 faces, E3 ratio, E4 empty ratio, pills clear, pacing); loudness re-measured
  -14.3 LUFS / TP -1.6 = v44 (audio stream identical). Evidence in `download/v45_evidence/`.
- Honest notes: master rendered video-only in Remotion 4.0.547 then muxed with the v44 master
  audio stream (ffmpeg mux; loudness unchanged by construction AND measured). Shorts/TikTok targets
  verified via the geometry assert + still-frame zone overlays (owner's default target = IG,
  pixel-audited). The punch-in is an intentional reframe required to satisfy BOTH face-safe AND
  above-the-65%-line captions on chest-up footage. GitHub PAT + Telegram bot token were exposed in
  the session CONFIG again — rotation remains owner-action (GitHub settings / @BotFather /revoke);
  repo secret-scanned before push, local secret material purged at cleanup.
- PHASE 46 (v46_volt_bottomfill, 2026-11-30): owner ask "the two white-grid listicle scenes
  (~0:16-0:22 WHAT CHANGED, ~0:33-0:40 WHO IT'S FOR) read as empty at the bottom; fill them with
  the LIVE speaker, no background; no floating grey mono". Shipped BF2 live waist-up cutout
  (per-frame isnet mattes; a clipped lamp shade initially rode the matte — fixed by widening the
  crop so the background object is fully in frame + face-anchored guard), alpha_composite contact
  shadow baked into the PNGs, volt chip for "FROM THE EDIT DESK", BF4 void rule (fill band
  y65-89.5% every frame, empty <=10%). Segment render + splice kept the rest of the master
  untouched (1372-frame paired compare: zero divergence beyond re-encode noise); loudness
  -14.3 LUFS / TP -1.6 unchanged; assert 16/16. Lesson: when a background object touches the
  subject silhouette, don't shrink-crop it out of the segmentation frame — give isnet the whole
  object and it separates cleanly; and cascade face boxes overshoot the hairline, so footage-
  content face exemptions must be area-based, not strict containment.
- PHASE 52 (v52_rawwalk, 2026-12-01): owner verdict "volt canvas was wrong fit" on the outdoor
  walking footage -> STYLE-FIT GATE (G1-G4) registered as permanent STEP 0 (SKILL.md + GENRE
  INDEX): classify footage by measurement BEFORE style choice, map with fit-scores, warn-once
  rule, and a FIT axis in the critic ("does the style serve THIS footage's emotion/purpose?" —
  mechanics-only 10/10 is not acceptance while FIT < 8). Re-edit as F19 raw-walk: footage-first
  grammar (W1-W8) with minimal type, dim slams, chin-anchored punch-ins, gap-gated ambience and
  a whisper-level piano bed. Two new field lessons: (1) Remotion useCurrentFrame() called in a
  Sequence's PARENT reads the root frame — every fade clamped to invisible and the punch windows
  shifted -60f; the first render shipped silent overlays and was caught by the assert before
  delivery. (2) On bright-sky handheld footage, whole-frame white-text scans false-positive on
  clouds — caption detection must be band-scoped; and chunk-splice seams must be compared to the
  local motion baseline (walking median MAD 6.0), not absolute thresholds. afftdn cannot track
  gusty wind (stationary-noise model): numpy frame-conditional gap gating brought the ambient
  from -7.5dB to -23.3dB under voice while leaving speech frames untouched.

PHASE 55 (v55): first M0 usage-intent query (owner: multi -> R1-only policy) + first live
M8 music placement map (ambient-first for an intimate sofa hot-take: gaps gated -23.6dB,
piano only as HIT/PAD/swell accents) + v53 dark-plate caption rule promoted to a genre
baseline. ASR survived a full HF rate-limit outage via openai-whisper (azureedge) after
vosk-small produced a garbled transcript; the disputed phrase was cross-checked with two
engines and the owner chose the as-heard wording. Field lessons: frame MAD must be judged
at half-res on high-ISO indoor footage (full-res was noise-dominated 58.8 vs 1.8); the
chunk-seam gate is now not-an-outlier (>=5% natural frames above the seam MAD) plus a
frame-exact source-continuity test (off-by-one would show ~5.6); the main Remotion
Sequence must span to the end card so the 0.6s fade plays over video (probe f700 mean 0.0
caught the fade-over-black), with a <Freeze> tail for past-source frames.


## PHASE 56 — EDIT#5 event interview + F20 full PDF catalog ingest + PREF-UI SIMPLE (2026-12-02)

- **F20-EXPAND**: owner-supplied 9-page style-catalog PDF (salitricks carousel 10/11 ->
  2/11) parsed end-to-end: 54 cards (7-60) — v1 IDs S1-S18 kept STABLE (cards 7-24 match
  the v1 recipe list exactly), cards 25-60 registered as S19-S54 with recipes, Remotion
  implementation notes (2D CSS/SVG vs @remotion/three), difficulty, render cost; families
  grouped; X5 coverage map + propose-3 protocol registered; GENRE_INDEX X6 rows coupled.
  Cards 1-6 absent from the PDF (carousel page 1/11 missing) — logged as a coverage gap.
  PDF = recipe source ONLY (0 thumbnails copied as assets).
- **EDIT#5**: multi-cam award-stage interview (stage A-cam suit+red tie+headset; audience
  cutaways incl. masked man + dark-venue woman; second stage guest named in the speech).
  R1 rights flag warned once via Telegram (msg 991) + ack stored in manifest. R2 enforced:
  no names added anywhere. PREF-UI SIMPLE shipped (Q1=4 / Q2=6 / Q3=2 / Q4=1) -> AUTO gate
  picked A (9.0) and built B too (transcript numbers 36/15/2 -> R6-V1).
  Hook = strongest single-shot quote ("This is Iker, not just in the pitch but outside the
  pitch." 41.18-44.15s, A-cam only) replayed 96f below the face — R3 full-quote cap-override
  logged. 25 DP-chunked cues (pause/punct hard breaks + badness DP), 2 slams, 4 cutaway
  punch-ins 1.0->1.08. Venue-adaptive per-run gap gating (raw -4.6dB -> gaps -22.0dB);
  soft bed 'Life of Riley' CC-BY -18dB ducked -23.5. I=-14.0/TP=-2.3 post-AAC.
  Assert 11/11 + 12/12, mog 6/6 x2, critic 9 / FIT 9, guard [v37|v56].
- **PREF-UI SIMPLE** registered as the permanent owner-facing question set (plain language,
  defaults marked, no internal codes; "auto all" accepted).
- Field lessons: (1) loud-venue gating must be per-run adaptive — fixed -12dB broadband
  left residual -2.7dB; (2) karaoke red needs probes clamped to the visible∩active
  intersection — caption fades blend the red word (0.6-opacity red fails strict windows);
  (3) display windows must not outrun their words (orphan-red on 'the pitch.' — display
  capped at last-word+6f); (4) haar false-locks on masked faces (measured chin 0.75H vs
  real 0.48H) -> persistent-overlap rule + mandatory visual-review crops shipped to the
  owner; (5) h264 4:2:0 + crf18 softens thin white glyphs below thr195 (short-cue detect
  at thr170 inside the plate x-range); (6) sandbox recycling mid-phase killed background
  renders and a repo clone — re-cloned from GitHub (remote HEAD = last pushed commit) and
  switched to synchronous chunk renders.
- **PHASE 57 (2026-12-02)**: STEP 0 shipped v56.1 owner micro-fixes (M1 hook plate
  "THIS IS IKER." + subline ≤6 words; M2 watermark LEAVE; M3 +1px lighter border on
  plates over the two dark cutaways — luminance-classified 36.0/17.8 vs bright 69.0/87.1)
  via segment re-render (chunks 1-2) + byte-reuse of chunk 3 (f-diff 0.00) + untouched
  audio; v56 preset + GENRE_INDEX row confirmed and extended with the micro-fix block;
  F20 ingest CONFIRMED: S1-S18 stable + S19-S54 new (catalog cards 7-60; cards 1-6
  absent from the PDF — coverage gap logged). EDIT#6 = F21 tech/screen-demo on the 86s
  static-tripod tech clip: PREF-UI (msg 1007) + R1 screen-content rights flag (msg 1008)
  sent; AUTO defaults Q1=4/Q2=7/Q3=2/Q4=1 applied with logged reasoning; G1 gate
  (flow 0.07px/f, edu/tech tone, phone-demo window, gesture moments) -> F21 fit 9.2.
  Field lessons: (1) bright-blob minAreaRect merges wall/tee through pad margins —
  constrain to the phone rect and take the max-brightness-frame median; thin-strip
  templates conf 0.28 are rejected; (2) minAreaRect corner order needs explicit
  TL/TR/BR/BL re-sorting (sum-sort scrambles the unwrap — date-stamp detector read 0
  white px until fixed); (3) medaiapipe 1.2.3 dropped mp.solutions — tasks API +
  hand_landmarker.task; no-root libEGL solved by extracting libglvnd debs locally;
  (4) alimiter sample-peak limit -1.5dB still yields TP -1.1 (inter-sample overshoot) —
  limit at -2.0dB and re-center loudness in a 2-iteration loop; (5) karaoke/caption
  dynamic keep-outs: demo cues drop below the screen, gesture cues below measured hand
  heights (F5 dynamic-wins rule generalized beyond faces); (6) variant-B gate tightened:
  referential numbers ("one video") do NOT qualify as stats.

### PHASE 58 — v57.1 creative pass (C1-C7 permanent) + PL9 end-card auto-fit (2026-12-02)

- **What**: v57.1 = segment grammar pass on the delivered v57 tech/screen-demo master.
  C2 zoom grammar (chin-anchored drift 1.06-1.09 per section, 10 accent-word snap punches
  6f-in/eased-out with TOTAL scale clamped 1.20, zoom-out resets at section starts,
  alternating micro-pan ramped with drift so edges never gap), C3 four transcript-fragment
  card drops (measured placement opposite the W1 gesture hand, face clearance computed at
  the max zoomed scale in each card window), C4 transitions (phone-screen mask-wipe at
  demo enter 164 / exit 351, blur-dip at 770/1264, whip at 931/1623, plain cuts inside
  sections), C1 density quota asserted (33 events / 91.0s = 21.8/min >= 12), C5
  ideas_log.json (7 beats x 6 candidates, Murch weights .51/.23/.10/.07/.05/.04, top-3 +
  reasons), C7 ref mining (L3 top-3 + L1 x2 vocabulary; new banks REF-ONLY/additive:
  open-edits, motion-anything, awesome-video-editing, sparki — grade note logged).
  P4 kept D1 insert + tape + D2 gesture lines + captions + hook verbatim (all inside the
  same scene transform wrapper so the insert stays glued to the phone while the grammar
  moves). P6 music map unchanged; mix57_final.wav stream-copied, loudness re-measured
  identical (-14.3/-1.6 post-AAC). P5/PL9: end card re-fit with the histmap auto-fit rule
  (PIL textbbox 34->26, tw 613 <= 664; bbox asserted inside the frame on every end frame).
- **Field lessons**: (1) LIP-SYNC LOCK — a continuous untouched audio mix bans cuts and
  speed ramps; all creative events must be time-preserving transforms/overlays (0.5x ramp
  gags scored high but were rejected for desync). (2) Zoom anchor = CHIN, not eyes/face
  center: the face grows up/out and the chin line stays fixed, so the caption band and
  face-safe asserts survive zooms. (3) TOTAL scale = drift x punch must clamp at 1.20 or
  late-section punches overshoot the C2 cap. (4) haar face-width ratio is quantization-
  noisy (+/-5-6%) and haar misses cap+glasses speakers 6/8 times — SIFT+RANSAC similarity
  scale between master and source frames measures zoom drift/punch/reset to ~1% (8/8
  probes matched). (5) Whip translate must be scale-compensated (scale 1 + 2|tx|/720) or
  the pan exposes black edge gaps at scale 1.0. (6) Card text needs PIL-measured fit +
  zoomed-face clearance (face box at s_max + 12px) BEFORE baking; card windows shifted
  after punch decay windows to avoid the zoomed face. (7) End-card auto-fit is a BUILD-
  time PIL measurement baked into the EDL (no font-loading races in the renderer) and a
  RUN-time per-frame pixel assert on the delivered master.
- **Artifacts**: master `download/v57.1_techdemo_master.mp4` (91.0s, 24.5MB); evidence
  `download/v57.1_evidence/` (C2 drift/punch/reset pairs, 4 card crops, mask-wipe strip,
  whip/blur-dip pairs, PL9 end-card before/after, guard [v57|v57.1], contact sheet,
  creativity density chart, ideas_log.json, assert_p571.json, render_report571.json);
  EDL `scripts/p57/out/event571_edl.json`; render source mirrored to
  `components/p58-render/`; preset `presets/v57_techdemo_baseline.json`
  (+creative_pass_v571). Telegram LIVE delivery + SEPARATE final report; push NO-CI.


## PHASE 60 (2026-12-05) — v60 YT-podcast two-speaker edit + GRADE-RESCUE + outputs/ archive
- Lesson: ASK-USER TIMING works — recon FIRST (ffprobe + 2-chunk quick ASR + D0 scan +
  shot inventory), then ONE ask-user block within 10 minutes: all 5 answers came back
  explicit, 0 defaulted. A second ask is permanently banned; late replies become
  v-next micro-fixes.
- Lesson: grade the SOURCE CLIPS first, composite graphics after — background-anchored
  exact WB gains feedback-tuned on single frames beat a global guessed gain (skin hue
  shift <=2 achieved, target cast hit +/-0.03). Percentile normalize must SKIP honestly
  when contrast is healthy — identity is a valid, logged outcome.
- Lesson: mog flags can be real-world texture, not render bugs — the v60 corner flag was
  a studio table shadow; compare master-vs-source crops before "fixing" anything.
- Lesson: P7 stock inserts — when the sources are unreachable from the sandbox, ship 0
  inserts and log the unspent budget; never fabricate assets.
- Lesson: speech-led podcast audio — bed ONLY intro/outro, laughs and room tone kept
  full; the 0.85x laugh ramp is video-only or lips desync (lip-sync lock class).
- Lesson: outputs/ archive (A1-A6) — INDEX row needs sha256 + TG msg id + PENDING
  verdict until the owner eyeball; cap 4 FIFO; >95MB triggers the 720p crf21 archive
  copy. Push verify = remote HEAD match + NO-CI (zero workflow files) + badge audit
  (0 Unverified) + secret scan clean.
- Lesson: a dead GH token (401) must not stall the pipeline — stage registrations in
  scripts/pXX/repo_registration/ and ship them with the next valid token (this run).
- ROTATE tokens after session (standing rule).


## PHASE 63 (2026-12-08) — F23 Blender MCP optional 3D layer + v60-hybrid rebuild
- Lesson: the mcp-for-blender addon REFUSES `blender -b` (its guard is right: timers do not
  keep background Blender alive in 4.3) — run Blender under Xvfb and drive the addon socket
  (JSON, execute_code) from our own client. pip blender-mcp 2.0.0 = the renamed
  mcp-for-blender package; the GitHub repo is ahujasid/blender-mcp.
- Lesson: rembg's default bria-rmbg-2.0 (1.02GB) OOMs a 4GB sandbox — u2netp session works
  for person mattes (46-61% coverage) at a fraction of the RAM.
- Lesson: honest F23 fidelity — a single-frame source cannot support a 180-360° orbit
  (plane edges); ship a ±28° arc with real parallax and LOG the deviation. Dolly-zoom
  vertigo works honestly on layered planes: lock subject size (focal compensation) and the
  background compresses for real.
- Lesson: Blender windows must live in NON-SPEECH windows (laugh burst, post-speech tail);
  a frozen-frame camera move over a talking mouth is a lip-sync violation (v60's ramp slot
  was exactly the right place for the vertigo).
- Lesson: N3 grade extension on an already-graded base needs a G8 highlight shoulder or the
  clip assert fails (S-curve pushes highlights over 250). ffmpeg curves+vibrance passes the
  same asserts ~10x faster than per-frame numpy.
- Lesson: chapter/transition events must be RE-ANCHORED when transition frames move (N4) —
  a uniform +27 shift silently desyncs event anchors from the re-timed chapters.
- ROTATE tokens after session (standing rule).

- 2026-12-08 PHASE 64: v64-hybrid TRUE Blender 3D (owner tech video, sha 5db82126…) — 7 Blender scenes (8953s wall), frame-exact xfade splice, v63 rejected+quarantined, outputs/ removed from repo (renders local-only). See docs/v63_postmortem.md + presets/v64_blender3d_baseline.json.

- 2026-12-09 PHASE 66: v66 REAL master = v57.1 recipe + F22 2.5D hero moves (3 windows, EXACT-2.5D, curves asserted per frame); OpenHiggsfield REJECTED-logged + Blender FROZEN re-stated; MODE B rebuild from owner raw (sha 5db82126…); audio = mix57 bit-exact (-14.3/-1.6); TD1-TD7 delivered API-verified. See presets/v66_techdemo_f22_baseline.json + components/p66-render/.

- 2026-12-10 PHASE 69: v69 PRO EDIT SUITE v2 on the tech video (MODE B rebuild from v68
  preset + r68 project): A1 beat-sync (6 snapped, 18 no-snap logged, ±80ms, sentence-start
  wins), A2 smart ducking (attack 100ms / release 350ms / depth 16dB, gap-rise 15.7dB),
  A3 afftdn NR (presence kept 0.19dB) + A4 de-reverb SKIPPED (no echo) + A5 POST-AAC
  I=-14.0/TP=-1.5 (alimiter level=disabled fixed AAC overshoot), MO1 velocity motion blur
  (F22/whip windows; static-text keep-out asserted), MO2 autoreframe module registered
  (not applied - PERSONAL lock), TX1 text-anim library (elastic mind-map node + bounce
  end-card glyph; v68 dead-code pop FOUND+FIXED via zoned-diff asserts), TX2 FA/EN probe
  (Vazirmatn RTL, contrast 4.5:1; burned-FA not applied - no owner ask in continuation),
  TX3 SRT/VTT (en+fa, cue-sync median 11.7ms), DL1 3 thumbnails 1080x1920+1280x720,
  DL2 encoding_profiles.json. Asserts 37/37; guard [v66|v68|v69]. See
  presets/v69_prosuite2_baseline.json + components/p69-render/.

- 2026-12-11 PHASE 70: v70 = v69 verdict fixes (N2 mask-wipe@164 -> whip via composition
  override + segment splice, video-only; A5 re-verified on delivered audio p25 -54.9dB;
  THUMB=#1 -> poster source; BURNED-FA=NO) + OG POSTER FIRST-FRAME standing feature
  (N=1 owner-ask DEFAULT, sample-exact 2000-sample audio pad, OG4 probes frame0 1.368 /
  seam 0.000, TP re-fix after pad, loudness POST-AAC I=-14.0/TP=-1.5, SRT +41.7ms
  re-time, OG5 assert adjustments). SK1-SK5 registered (og-poster-frame module,
  THUMB_CTR_DESIGN doc, mcp-photocraft/mcp-vectorcraft wrappers + fallback, Anton font +
  FONT_LICENSES, OG_POSTER platform doc). Asserts 39/39; guard [v69|v70]. PhotoCraft/
  VectorCraft probed NOT exposed -> PIL fallback logged. See presets/v70_ogposter_baseline.json
  + components/p70-render/ + components/og-poster-frame/.
