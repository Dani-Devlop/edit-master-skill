# PHASE 43 — TWO EDITS + PROMPT-VIDEO PAIR LIBRARIES (2026-11-30)

## Engine actually executed
- **Remotion 4.0.547** local (`npx remotion render src/index.tsx CarReel43|VoltReel43`,
  chrome-headless-shell) — ALL motion/transitions/UI for both masters.
- **ffmpeg 7.x** — loudnorm (measured 2-pass discipline), ebur128 verification, evidence decode.
- **faster-whisper small int8** — talk-head word-level timestamps (134 words, single speaker).
- **rembg isnet-general-use + alpha-levels** — REAL avatar cutout (V7).
- **PIL/librosa** — evidence crops, contact sheets, guard pairs, onset/flatness audio checks
  (decode/analysis ONLY, never the render engine).
- No GitHub Actions / no CI / no WebM. Masters are H.264 720x1280@30 MP4.

## EDIT#1 — Porsche 911 GT3, restrained dark-neon (`download/v43_car_master.mp4`, 14.47s)
- Source: repo-stored raw `car.mp4` (sha256_16 `970d5c21d5cfc281`, 13.02s engine-audio
  b-roll — the exact PHASE 41 source; no re-upload, no substitute).
- Build: cold-open WING detail @0.5x + upper-third GT3 lockup (no full-frame wash) →
  horizon match-cut wide @1.5x → front + "911 GT3" lower-third → caliper shot 1.5x→0.5x
  eased ramp + "0–100 · 3.4S" chip → rear 3/4 "4.0L FLAT-6" → wheel slow-mo 0.5x with
  wheel-ring accent (3px, alpha 0.6) + "20″/21″ FORGED" → profile @1.5x + tape
  "NATURALLY ASPIRATED" + "318 KM/H" → dash + RPM counter-ring rolling to 9,000 (circle
  match-cut from wheel ring) + REDLINE chip → sill → seats slow-mo → tail outro
  wordmark + frozen-first-frame loop-hold.
- Restraint R1-R6 verified: R1 no aurora (cool lift ≤0.11 only) · R2 headlight bloom
  core r≤8px i≤0.5 · R3 interior blacks lifted to readable (brightness 1.4 dash / 1.3
  sill; carbon deeps stay true black by material) · R4 ring 3px ≤0.6 · R5 whip ≤5f,
  ramps 0.5x/1.5x eased · R6 grain 0.05 vignette 0.28 · ONE accent = car red.
- Audio: engine follows per-shot ramp pitch; sparse foley (impacts/whooshes/ticks/riser,
  0.13–0.32) — whoosh confirmed via spectral-flatness 0.056 vs engine 0.003; ticks window
  RMS +46%. **Measured: I = -13.9 LUFS, TP = -3.8 dBFS (ebur128 on delivered master).**
- Specs: VERIFIED set only (4.0L flat-6, 9,000 rpm, 0-100 3.4s, 318 km/h, 20″/21″ forged).

## EDIT#2 — grey-sweat talk-head in F15 VOLT (`download/v43_volt_master.mp4`, 45.8s)
- Source: attached `4_5792885068020059384.mp4` (41.73s, 720x1280@30, single speaker).
- Transcript (faster-whisper, 134 words): IG-growth testimonial; hook
  "…honestly I felt stuck." (0.98–3.22s), "tripled" @14.7s.
- Avatar = REAL speaker cutout (isnet + alpha levels; semi-alpha 0.4%).
- **Identity discipline: NO handle, NO verified badge, NO follower/post counts** (none
  owner-provided or verified). IG card keeps its shape with niche
  ("AUSTRALIAN CREATOR · FREELANCER") + verbatim bio quote only. Quote cards carry the
  speaker's own transcript lines, never invented numbers.
- Sequence: cold-open hook replay + pixel-confetti volt burst (face-safe bands) + 2-line
  lockup "FELT STUCK." (volt tape) → A-roll karaoke (proven T2 two-font system, volt
  active-word highlighter, safe-zone + scrim, auto-fit) → IG profile card over deliberate
  focus-pull blur + volt halftone grid → zoom-through shrink-to-card on white grid →
  sparkle-bullet listicle #1 (WHAT CHANGED) → A-roll 2 → floating black quote-cards with
  depth-of-field + parallax → listicle #2 (WHO IT'S FOR) → A-roll 3 + "GIVING VIRALIZED
  A GO" tape → outro "FELT STUCK → GROWING." + confetti + loop cue.
- Palette: off-white grid canvas + VOLT accent + black cards; pink/magenta ONLY inside
  the IG avatar-ring gradient (volt→pink). **Measured: I = -14.3 LUFS, Peak = -1.6 dBFS.**

## Acceptance (evidence-or-invalid)
- Crops from BOTH delivered masters: `download/p43_evidence/` (17 files) — cold-open
  lockup, headlight bloom, caliper chip, wheel ring, rpm ring, tape+speed, outro;
  hook lockup, profile card, shrink, sparkle listicle, quote cards, karaoke plate,
  volt outro.
- Contact sheets: `v43_car_contact_sheet.jpg`, `v43_volt_contact_sheet.jpg` (1 frame/scene).
- M4 guard pairs (no axis worse than floor): `v431_guard_pairs.jpg` [v37 | v43-volt],
  `v43c_guard_pairs.jpg` [v41 | v43-car].
- Motion-aware blind critic round 1: **car 8.7/10 PASS, volt 8.8/10 PASS** (stop-loss 0
  used). Rubric + measured checks: `scripts/p43/critic_r1_final.json` (repo: docs/p43).
- OWNER eyeballs the sheets and decides. No self-declared gate numbers beyond above.

## Library bank L1-L4 (`components/prompt-bank/L1_L2_L3_L4_BANK.md`)
- L2 scenes.design: BANKED (free tier confirmed by their pricing page; scene-description
  vocabulary only, no email-gated prompt text copied). Preset moves adopted: lime-ribbon
  talking-head → F15 ribbon/tape; percentage counter ring → proven ring; bold caption
  talking-head → karaoke plate.
- L3 motion-graphics.org: 7 creator prompts banked verbatim (free public pages); view
  markers observed (4.1M/2.3M/1.9M) logged WITHOUT per-title pairing (nothing fabricated).
- L1 createmotion.io: PARTIAL — 15 item titles from inline initial state; catalog is
  JS-paged. L4 academy.codearia.com: BLOCKED-soft (soft-404 subpages; 0 prompts banked;
  internal 55-prompt bank remains the fallback). Zero paywalled scraping; zero video
  downloads; zero fabricated entries.
- Replica tests: L2 lime-ribbon + bold-caption → F15 tape/plate (PASS, see crops);
  L3 showreel "go all out" cold-open + slow-reveal assembly → EDIT#1 (PASS); L1 exploded
  detail-language → restrained glow badges (PASS). Stop-loss 0.

## Additive files (no proven file touched)
- `components/p43-render/` (src/theme43.ts, refvocab.tsx, Car43.tsx, Volt43.tsx,
  volt_words.json, index.tsx, Root.tsx; media/fonts/sfx stay uncommitted per project rule)
- `presets/f15_volt_personalbrand_baseline.json`
- `components/prompt-bank/L1_L2_L3_L4_BANK.md`
- `SKILL.md` quality-floors block: F15 style-trigger + v43-car floor entry.

## OWNER DECISION REQUESTED
Ship both masters (delivered via Telegram "Test Edit Skill") or iterate. Reminder:
**ROTATE the GitHub + Telegram tokens after this session.**
