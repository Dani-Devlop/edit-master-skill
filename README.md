# 🎬 Edit Master Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub release](https://img.shields.io/github/v/release/Dani-Devlop/edit-master-skill)](https://github.com/Dani-Devlop/edit-master-skill/releases)
[![Stars](https://img.shields.io/github/stars/Dani-Devlop/edit-master-skill?style=social)](https://github.com/Dani-Devlop/edit-master-skill)
[![Forks](https://img.shields.io/github/forks/Dani-Devlop/edit-master-skill?style=social)](https://github.com/Dani-Devlop/edit-master-skill/fork)
[![Last commit](https://img.shields.io/github/last-commit/Dani-Devlop/edit-master-skill)](https://github.com/Dani-Devlop/edit-master-skill/commits/main)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**One markdown skill + a component library that turns ANY AI agent into a
premium short-form video editor.** Graphics-first, Instagram/YouTube-native,
beat-locked, 3D-capable — and honest about its own quality.

Works with Claude · ChatGPT · Codex · Cursor · Gemini CLI · plain chat.
Free & open source (MIT). Your weak laptop is fine: heavy rendering happens
in the agent's sandbox/cloud; you receive the finished MP4.

---

## ✨ What it does

Give it raw footage (or let it find the source itself) and it runs the whole
pipeline: transcript & tight cuts → scene plan → designed graphics scenes →
karaoke captions → camera language → grade → 3D accents → cue-sheet sound
design → platform masters + cover. The edit itself is the entertainment:
playful, interactive, motion-rich — enjoyable even when the topic isn't.

## 🖼 Visual Gallery

Live style menu (each strip = 3 real frames from an actual delivered master;
regenerate any missing thumb on request — renders stay local by owner policy):

| Style | Command | Look |
|---|---|---|
| tech-demo (PRO suite v2) | `/tech` | ![tech-demo](docs/STYLE_GALLERY/thumbs/tech-demo_v69.jpg) |
| podcast-clean / talking-head | `/podcast` | ![podcast](docs/STYLE_GALLERY/thumbs/podcast-clean_v37.jpg) |
| infographic / listicle | `/explainer` | ![infographic](docs/STYLE_GALLERY/thumbs/infographic_v26c.jpg) |
| replica-classic graphics | `/infographic` | ![replica](docs/STYLE_GALLERY/thumbs/replica-classic_v36.jpg) |
| F22 2.5D cinematic layer | (add-on) | ![f22](docs/STYLE_GALLERY/thumbs/f22-cinematic_v65.jpg) |

Full menu incl. volt-brand `/volt`, event-interview `/event`, raw-walk `/walk`,
car-cinematic `/car`, mv-pixel `/mv`, stickman family `/stickman*`:
**docs/STYLE_GALLERY/index.md** (Ask-User ships it as a numbered sheet).

### Showcase

![showcase grid](docs/SHOWCASE/showcase_grid.jpg)

| | |
|---|---|
| ![before/after grade](docs/SHOWCASE/before_after_grade.jpg) | ![f22 demo](docs/SHOWCASE/f22_moves_demo.gif) |
| ![note cards demo](docs/SHOWCASE/note_cards_demo.gif) | ![mind map](docs/SHOWCASE/stills/v68_mindmap.jpg) |

Full-frame stills: [`docs/SHOWCASE/stills/`](docs/SHOWCASE/stills) — v68 F22
crash-zoom, v68 typewriter end card, v66 counter-zoom dolly, v37 talking-head.

## 🚀 Features

- **Graphics-first scene engine** — 19 scene types (full-screen text, line+
  text, painting, illustrations, graphs, B-roll+text, UI listicles, counters,
  before/after, polaroid cascades, insert worlds, 3D type slams…)
- **Karaoke captions v2** — bold sans, single active-word highlight, spoken
  dim, looping sweep, word-timestamp sync, RTL/Persian support
- **IG-native feel** — onset-locked cuts, pseudo-UI interaction (tap/swipe/
  comment/notification/heart), seamless loop, kinetic slams, idle micro-
  motion, selective color, tight pacing, film texture
- **Living footage** — full-bleed performance beats + video-in-card
  polaroids (never a frozen slideshow)
- **3D accents** — Blender headless / ArtCraft 3D Stage; extruded type,
  floating cards, counter rings, callout orbits, world inserts
- **Honest quality gates** — binary human-visible checklist + independent
  blind critic + frame-crop proofs; no self-reported fake scores
- **Full automation** — song-ID (fingerprint + lyrics), source fetch, style
  proposal; asks only when truly blocked
- **Multi-platform masters** — Reels / Shorts / TikTok / Telegram / LinkedIn
  (+1:1, 4:5), per-platform safe-zones & loudness
- **PRO EDIT SUITE v2 (Phase 69)** — beat-sync (±80ms, sentence-start wins), smart
  ducking (envelope sidechain 100/350ms, depth 16dB), spectral NR + RT60-gated
  de-reverb, TRUE velocity motion blur (static text/face keep-out), text-anim
  library (genre-guarded, max 2/video), FA/EN support (Vazirmatn RTL), SRT/VTT
  export (≤7 words/≤2.5s cues), auto-picked thumbnails, platform encoding
  profiles. Builds on the **PRO SUITE (Phase 68, permanent)** — license-logged SFX bank with
  auto-placement (whoosh/pop/impact/riser, ducking, density 1-3); GUARDED
  kinetic typography (max 3 Murch-scored words, scale ≤1.15, rotate ≤3°);
  per-genre VFX layer (film grain ≤0.06, chromatic aberration on fast moves
  ≤2px, grain/flare/vignette genre-gated); story-structure auto-rhythm
  (hook/problem/solution/cta); F22 2.5D hero moves (crash-zoom, counter-zoom
  dolly, orbit-parallax, tier EXACT-2.5D); mind-map graphics for explainer
  triggers; typewriter end cards; DUAL OUTPUT (HQ master crf18 + <10MB
  preview crf31) per delivery

## 🎚 Genre index

| Genre | Baseline preset | Latest master |
|---|---|---|
| tech / screen-demo | `presets/v69_prosuite2_baseline.json` | v69 (F22 + PRO suite v2: beat-sync + smart ducking + velocity motion blur + text-anim + FA/EN + SRT/VTT, 91.0s, I −14.0 / TP −1.5) |
| tech / screen-demo (F22 only) | `presets/v66_techdemo_f22_baseline.json` | v66 (asserts 15/15) |
| event-interview | `presets/v56_event_interview_baseline.json` | v56 |
| talking-head / podcast-clean | `presets/v55_talkinghead_baseline.json` | v55 / v37 |
| raw-walk | `presets/v52_rawwalk_baseline.json` | v52 |
| car dark-neon | `presets/v43_car_darkneon_baseline.json` | v43 (critic 8.7) |
| volt face-card | `presets/v47_volt_facecard_baseline.json` | v47/v51 |
| mv pixel | `presets/v39_refstyle_baseline.json` | v39/v51-B |

Full table: **docs/GENRE_INDEX.md**.

## ⚡ Quick start

    git clone https://github.com/Dani-Devlop/edit-master-skill.git
    # load SKILL.md into your agent (see Install below), then say:
    # "Edit this raw clip into a 30s IG-native reel in your best style."

No filesystem? Paste SKILL.md at the top of any chat — it runs as a mode.

## 🧩 Install per agent

- **Claude Code / Codex / Cursor / Gemini CLI:** copy SKILL.md (+ components/,
  presets/) into your skills directory, or point the agent at the repo path.
- **Any chatbot:** paste SKILL.md; keep the method, formulas and checklists.
- **MCP/agent platforms:** expose the render engines (below) as tools;
  SKILL.md is the brain, the renderer is pluggable.

## 🛠 Toolstack

| Layer | Tools |
|---|---|
| NLE / motion | FilmCraft, EffectCraft, ArtCraft Studio 3D Stage, Remotion (+captions-themes, reels-editor, ads, motion-craft), HyperFrames |
| 3D | Blender headless + blender-cli / Blender MCP |
| Analysis | whisper/faster-whisper, librosa/aubio, rembg/isnet+mediapipe, chromaprint/AcoustID/AudD, yt-dlp |
| Composite / master | ffmpeg, PIL/numpy |
| Assets | Google Fonts, Pexels/Pixabay/Mixkit/Coverr, Pixabay Music/YT Audio Library/Freesound, OpenMoji/Twemoji, Wikimedia/Met/Rijksmuseum (PD art), PolyHaven/ambientCG/RenderCrate |

## 🎯 Quality & honesty

Pass-to-post = **10 binary human-visible checks** (living footage, hook
occlusion, video-in-card, cutout depth, semantic stickers, tissue fill, no
internal labels, single-accent palette, legible hook, no glyph overlap)
**+ ≥70% IG-native match** scored by an independent blind critic on decoded
frames. Every claim ships a frame-crop proof. Stop-loss after 2 rounds →
hybrid human polish or executor swap. Numbers are never invented.

## 📊 Results

See `test-results/` for masters, covers, contact sheets, gate ledgers,
cue sheets and sha256 manifests.

## 🙏 Credits

**Reference tutorials (studied frame-by-frame):**
Joseph | Video Editing (premium reels, minimal talking-head, 5-phase),
Dan Kieft (AI editing course), Grow with Alex (5 basics + beat table),
Softgirlnocode (HyperFrames), Jason Cooperson (setup guide).

**Concept repos (MIT):** Jakeschincariol/youtube-agent-skill (21 hooks,
scoring, EDL, retention), Jakeschincariol/instagram-agent-skill (26 hooks,
beats, humanizer, caption lint).

**Adopted pipelines (MIT):** andrebrito16/skill-reels-editor,
vshukla7/remotion-captions-themes, Maartenlouis/remotion-ads,
haidrrrry/claude-remotion-skill, MotionCraft skill.

**Engines:** ArtCraft (FilmCraft/EffectCraft/Studio), Blender + blender-cli +
Blender MCP, Remotion, HyperFrames (HeyGen), ffmpeg.

**IG reference creators:** @eightsenses.media, @keevinnlc,
@nikhilmotion.vlc, @sambee9991.

**Assets/fonts/audio:** Google Fonts, Pexels/Pixabay/Mixkit/Coverr,
Pixabay Music / YouTube Audio Library / Freesound, OpenMoji/Twemoji,
Wikimedia Commons / Met Open Access / Rijksmuseum, PolyHaven/ambientCG/
RenderCrate. All license-logged in docs/RESOURCES.md.

## 🤝 Contributing

Issues + PRs welcome (see CONTRIBUTING.md). New scene types, sticker
species, language packs and platform presets are especially wanted.

## 🗺 Roadmap

More 3D moves banked · color-source pipeline · more genre presets ·
bilingual subtitle packs · public example gallery.

## 📄 License

MIT — use it, change it, ship it. See LICENSE.

---

If this saves you an editor's fee, ⭐ the repo so more creators find it.

## Results (Phase 32-R2)
- **Preset reels**: generalized preset renderer (op engine) -> 5 FULL genre reels
  (cars/fitness/education/branding/mindset), 12s 720x1280@30, all gates PASS
  (volt census 0.0-6e-05, hook fit 0.60-0.64W, loudnorm, QA keyframes).
- **Supercut v2**: 30.5s variety montage, -14.2 LUFS, loop-hold end card,
  per-segment world-aware census PASS.
- **Adoption wave**: histmap skill (EXACT helper copies + F12 family, ZERO neon
  route lines), 55-entry internal prompt bank, 8 repos security-graded + banked
  (all MIT, zero network-capable files banked, deny-lists recorded).
- **Residual fixes**: palette census targets + invert rule (F1), Pillow
  alpha-overwrite shadow discipline (F2, verified empirically), hook natural
  advance + OCR legibility gate (F3, verified: ink was clipped at canvas edge).
- **Honest pendings**: v26b master re-render awaits fresh SOURCE URL (CDN 403);
  match% vs IG refs pending (refs unreachable since 26.04); self-critic x3
  median 6.2 delivered instead.

## Results (Phase 31)
- **v26 master delivered**: T-1 WELCOME 27.9s 1080x1920@30 — 29 gate IDs PASS,
  B1-B10 binary ALL YES, collision census 700 frames / 0 overlaps, decoded hook
  fit 0.89W with 20px clearance, palette census 0.0 off-palette, loop-sim 0.918,
  loudness -14 LUFS / TP <= -1.5. Blind critic x3 median 7.7 (showcase).
- **Hardening**: 5 regression negatives (palette leak / cropped hook / burned
  labels / dead frame / glyph overlap) all correctly FAIL their gates.
- **Module matrix**: 5 genres PASS via the banked module kit.
- See `docs/GALLERY.md`, `docs/BANKING.md`, `docs/HISTORY.md`, `test-results/p31/`.
