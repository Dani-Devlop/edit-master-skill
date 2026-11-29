# PHASE 37 — EKKO CAST talking-head edit (v37) — evidence report

Date: 2026-11-29 · genre: podcast talking-head reel · source: `4_5793266830483131539.mp4` (720x1280@30, 80.38s)

## Master
- `v37_master.mp4` — **81.97s** (2454 rendered frames @30fps + container padding), 720x1280, H.264 CRF23 + AAC 192k
- sha256_16: see `docs/p37/evidence/critic` run · loudness **MEASURED on final master: I = -14.5 LUFS, TP = -1.7 dBFS** (contract -14±0.5 / ≤-1.5 ✓), LRA 4.3
- cold-open hook: "No action gets taken. / No execution." (src 15.5-17.0s) replayed at t=0 + kinetic lockup; body intact; source red EKKO CAST outro kept, brand zoom 2.3x

## Engine truth (only tools actually executed)
- Remotion 4.0.547 render pipeline (chrome-headless-shell 158) — ALL motion/transitions/UI
- ffmpeg 7.1.5 — reorder, loudnorm 2-pass (measured values applied linear), limiter headroom TP=-2.3 pre-AAC, decode verification
- faster-whisper 1.2.1 (small int8) — 313 words w/ timestamps; KMeans(2) MFCC+YIN diarization
- PIL — contact sheet / [source|ours] pairs / evidence crops (all decoded from the delivered master)
- Blender / FilmCraft / EffectCraft / HyperFrames / Playwright: NOT USED (not needed for 2D talking-head overlay; logged honestly, none claimed)

## Speaker map (evidence-based)
Heuristic KMeans output was SWAPPED after frame evidence: burned-in tag "JACOB / EKKO ATHLETE"
visible on-camera at t=9.0s while the JACOB echo line plays; "Nuno has been such a blessing in my
life" (35.8s) semantically requires JACOB as speaker. Final map: cluster A (8.1-16.5) = NUNO
(off-cam voice, reaction shots), cluster B = JACOB (on-cam). Designed lower-thirds: NUNO tagged
"EKKO ATHLETE — VOICE" (off-cam attribution), JACOB "EKKO ATHLETE". Residual ambiguity is an
owner-decision item (blind critic flagged the voice-tag grammar).

## Playbook coverage (T1-T10)
T1 hook lockup+invert bites · T2 two-font karaoke captions (Inter 800 body / Playfair italic keywords, red
active-word marker, auto-fit 42/38/34, safe-zone y≤980 + bottom scrim) · T3 voice-attribution lower-thirds
(source carries its own burned tags; duplicates rejected by V3 discipline) · T4 punch-ins at all 6 detected
cuts (cumulative zoom ≤1.13), dutch -2.5° hook, +2° snap-back · T5 visual change at every beat (15 scenes /
80s) · T6 listicle rhombus+bars, TALK→DO before/after, 0→100% ACTION counter, DM/comment bubbles
(near-verbatim transcript) · T7 pattern interrupt at garbled-overlap 64.3-67.3s (desat 80% + audio dip +
push-in + snap-back flash) · T8 full-screen quote scene (camera-track) + thesis graph (glowing grid, ball
rides the red "pain of staying" bar — semantics corrected in round 3) · T9 cue-sheet: 31 synthesized SFX
(impact/whoosh/pop/tick/riser) + ambient bed with speech-duck; loudnorm measured · T10 natural grade +
grain/halation/vignette, single accent #E00000, source brand outro.

## Iterations (blind critic, stills rubric, strict)
- Round 1: 4.9/10 → fixes: master-time windows corrected, face-safe layout (V5), collision removal,
  caption auto-fit, vignette tamed, blur-arrival removed
- Round 2: 5/10 → fixes: red karaoke marker on every active word, bottom scrim, graph semantics
  (staying-pain bar = red/high), counter "%" unit, garbled-caption suppression window, lower-third out of
  UI zone, stronger shrink-to-card, 2.3x outro brand zoom
- Remaining known items (owner decision): no CTA/handle on outro (source branding only — inventing a
  handle would fabricate content), voice-attribution card grammar, motion polish judged from stills only.

## Evidence (all decoded from delivered master)
- `v37_contact_sheet.jpg` — 15 scene frames
- `v37_pairs_source_vs_ours.jpg` — 4 [source | ours] pairs
- `crop_*.jpg` — 11 V-fix evidence crops (karaoke two-font, slam-no-face V5, graph ball, quote underline,
  hook lockup, listicle rhombus, lower-third card, bubble shadow, counter ring, shrink card, outro zoom)
- `v37_critic.json` — latest blind-critic rubric
- Loudness/loop measured via ebur128 on the delivered file; integrity verified by full decode (rc=0)
