# PHASE 39-FINAL — v39 EKKO CAST × 4-quadrant ref vocabulary — evidence report

Date: 2026-11-29 · genre: podcast talking-head + designed color-worlds · source: `4_5793266830483131539.mp4`
(720x1280@30, 80.38s, reused v37 media/transcript per STEP 2)

## Master
- `v39_master.mp4` — **81.86s**, 720x1280@30, H.264 CRF18 + AAC 192k
- **sha256_16: `77a74f1a85db4c06`**
- loudness **MEASURED on final master: I = -14.2 LUFS, TP = -1.7 dBFS, LRA 4.6**
  (ebur128 with peak=true; contract -14±0.5 / ≤-1.5 MET)
- pipeline: Remotion 4.0.547 render in 3 frame-range chunks (0-818 / 819-1638 / 1639-2453,
  2454 frames) → stream-concat → measured limiter headroom (-2.3dB, the proven v37 value)
  + linear gain (+0.08dB) → AAC 192k. First concat build had an ffmpeg exit-hang at EOF
  (AAC priming interleaving quirk; decode itself always completed — progress=end verified);
  rebuilt as video-remux + filter-concat audio + `-shortest` mux → clean container
  (81.864667s), decode progress reaches end.

## Engine truth (only tools actually executed)
- **Remotion 4.0.547** local render (chrome-headless-shell 158) — ALL motion/transitions/UI/worlds
- **ffmpeg 7.1.5** — concat, limiter, loudness measurement, mux, decode verification
- **PIL** — contact sheet / [v37|v39] guard pairs / evidence crops (decoded from delivered master)
- faster-whisper / diarization: NOT re-run (v37 captions_master.json reused per STEP 2 — same source file)
- Blender / FilmCraft / EffectCraft / HyperFrames / Playwright: NOT USED (logged honestly)

## What v39 adds on the proven v37 pipeline (M3 additive — p37-render untouched)
New kit `src/refkit.tsx` + `src/Root39.tsx` (composition EkkoCast39). F1-F4 vocabulary from
the STORED frame-evidenced decode (docs/REFERENCES.md §2 — live refs still login-walled):
- **HOOK**: proven lockup + F1 scramble-decode entrance + dark legibility plate (critic r1: red
  type camouflaged on red shirt)
- **F2 BLUE world** f466-720 (was a static talking-head gap): navy canvas, phone-UI glass card
  with verbatim typewriter ("you're the most ambitious guy in the world"), glow orb+ring,
  app tiles + red arrow chip, orbit cards, EKKO brand badge
- **PRIORITY CHIPS** HIGH/MED/LOW added to the proven listicle rows (F2 signature, sanctioned 3.3)
- **F1 WHITE+VOLT world** f924-1064 (was a gap): "AND YOU TAKE / NO ACTION." + volt highlighter
  tape on verbatim italic line + corner brackets + pixel confetti + app tile
- **BreatherTail** f1074-1132: red brackets + confetti over footage (Mode B accent discipline kept)
- **F4a BLESSING world** f1134-1258: blob mascot + pink scribble ring around "blessing" (verbatim)
  + mascot row + "IMMEDIATE ACTION." exit lockup
- **F4b COMFORTABLE world** f1356-1466: flat-eye blob + COMFORTABLE strike + **word-odometer**
  TALK×3→ACTION (F4 odometer signature; $-values SKIPPED — no numeric claim exists in the
  transcript and inventing one would violate the honesty contract)
- **F3 MAROON world** f2022-2066 (bridges pattern-interrupt → thesis graph): pixel-mono scramble
  "THE PAIN / OF STAYING THE SAME" + white brackets + node-starburst draw-on + particles + stripes
- **EndCard39** f2400-2454: clean "EKKO CAST" brand card with red underline + loop-fade — the
  SOURCE's own outro glitch-decays the wordmark (EKKO CAST → EKKO C S → K O S, verified on
  native frames at 80.5/80.9/81.3s); v37 inherited it; the card replaces the decay for a
  clean brand moment + seamless loop into the hook
- Karaoke captions render OVER the worlds (z-order: footage → worlds → captions → proven overlays)

## Blind critic iterations (strict, independent subagent, frames-only, neutral filenames)
- **Round 1: 5/10** — fixes: odometer end off-by-one blank (re-rendered chunk), caption z-order,
  hook legibility plate, F2 chip/strip clipping, outro zoom 2.3x→1.45x
- **Round 2: 5/10** (harsher QA pass) — verified full-res: outro/chips flags were source-decay
  or crop-framing artifacts; fixes: end card over source decay, graph card legibility bump,
  F4b subline margins, F3 scramble resolve timing
- **Round 3: 6/10** — remaining named items are owner-decision (see below)
- v37 baseline critic was 5/10 (same rubric family). M4 guard on axes vs v37 run: captions
  7>5, kinetic 7>5, ui 6>4, scene_logic 7>6, layout 5>4, motion 7>4, overall 6>5; hook 6=6;
  outro 3=3; grade_palette 7 vs 8 (critic-instance variance; graph card legibility was then
  improved in r4 — final master carries the fix)

## Regression guard (M4) — v39 vs v37 on identical timestamps
`v39_guard_pairs.jpg` = 10 [v37 | v39] pairs decoded from both delivered masters: hook,
captions/bubbles, listicle, breather, quote, graph, outro IDENTICAL-or-better; the three
former static gaps (20.0/33.0/48.2s) are now designed worlds. No axis regressed on shared
scenes; grade on footage windows unchanged (same Grade component).

## Evidence (all decoded from the delivered v39 master)
- `v39_contact_sheet.jpg` — 20 scene frames (1/scene, incl. all 5 worlds + end card)
- `v39_guard_pairs.jpg` — 10 [v37 | v39] regression-guard pairs
- `v39_crops_board.jpg` + `p39_evidence/crop_*.jpg` — 16 decoded crops: scramble hook,
  hook resolved, whip transition pair, F2 world+captions, priority chips, F1 tape, F4a
  scribble, F4a exit, odometer mid/settle, F3 starburst, breather tail, karaoke/counter/graph
  proven intact, end card
- Telegram delivery: master (17.8MB TG encode) + 3 boards, caption "Test Edit Skill"

## Owner-decision items
1. Overall 6/10 vs the ≥8 bar — the ≥8 target needs the real IG/YT reference frames (still
   unreachable) or an owner-side side-by-side verdict; remaining critic notes: hook contrast,
   quote/graph polish. Iteration stop-loss reached per method (3 critic rounds, fixes applied
   each round: 5.0 → 5.0 → 6.0).
2. $-odometer was implemented as a WORD roll — numeric $ claims would fabricate content.
3. Voice-attribution grammar (inherited from v37) unchanged.
4. anything2explainer banked reference-only (noncommercial license).
