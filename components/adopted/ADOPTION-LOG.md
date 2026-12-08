# Phase 32 F6 — 15-repo adoption checklist (security-grade EVERY repo before code)

| repo | grade | adopted | denied/dropped | stop-loss |
|------|-------|---------|----------------|-----------|
| kajisho5/ffmpeg-skill | A | SKILL.md + workflow.md -> opsverify contract layer | .claude/, tests/, .github/, bin/ (119MB engine not needed) | 0 |
| howseen-ai/claude-motion-design | CAUTION | SKILL.md -> HTML+Playwright+ffmpeg fallback engine spec | 4 fetch scripts DENY-LISTED (mcp21_client/mixkit_sfx_search/render_template/svgl_logos) | 0 |
| iart-ai/motion-skills | A | PACK-INDEX (19 packs/56 skills) + verify trio | child pack repos not fetched (index = vocabulary) | 1 (child fetch) |
| artemnovitckii/claude-animation-skills | A- | 11 family specs (F5-F11) | kit/setup.sh + tts_elevenlabs.py denied | 0 |
| Barty-Bart/motion-graphics | B | 6 specs incl. word-timed B-roll + object-separation | skills/*/scripts/ denied (network) | 0 |
| AgriciDaniel/claude-shorts | A | SKILL + 4 references (moment selection, face-track 9:16) | remotion engine not adopted (stack policy) | 0 |
| kurbaitaev/ghost-editor | B | 7 styles + people-rules + reverse-engineer method (19-style claim DISCREPANCY logged) | scripts/ denied (network + Mac renderer) | 1 (style count) |
| viettranx/3dviz-pro-max | A- | 223 recipes + capture.py screen gate + SKILL.md | site/brand/evals out of scope | 0 |
| yt-dlp, openai/whisper, heygen-com/hyper-frames | SKIP | already in stack / not adopted | — | — |
| LPengYang/MotionClone | SKIP | GPU generative research | — | — |
| CloudAI-X/threejs-skills, mattypark/Motion-graphics-skill | REFERENCE-ONLY | cloned, not banked (three.js / gráficos specs duplicative of banked sets) | — | — |

License-log: ALL 8 adopted repos = MIT (verified LICENSE headers, see per-repo
SECURITY-GRADE.md). Zero network-capable file was banked. Ghost-editor
Mac-renderer path explicitly NOT adopted (F6). All sources: github.com public
clones (shallow, depth 1).

# Phase 39 STEP 5 — genre bank (ADDITIVE, docs-only, banked for FUTURE videos)

| repo | grade | license | adopted | denied/dropped |
|------|-------|---------|---------|----------------|
| Vincentwei1021/video-shotcraft | A | Apache-2.0 (verified LICENSE) | SKILL.md + agents/ (product-demo shot grammar, 152-shot method) | assets/ previews 101MB not banked |
| vincentsch/explainroo | A- | MIT (verified) | docs (clips/commands/connectors/cut/formats) + AGENTS.md (local Kokoro+Whisper+canvas pipeline spec) | engine/*.js DENY-LISTED (network-capable: upload.js/player.js/runtime.js fetch) |
| Vincentwei1021/anything2explainer | CAUTION | Required-Notice: NONCOMMERCIAL (commercial use needs author authorization) | SKILL.md reference-only, license note attached | commercial use NOT cleared |
| iart-ai/explainer-video-skills | A | MIT (verified) | skills/ (diagram-animation, explainer-video, isometric-animation, whiteboard-animation, wrapped-video) | showcase.gif/html skipped |
| CK42BB/vox-explainer-skill | A | MIT (verified) | SKILL.md + references (vox-style-guide, ffmpeg-assembly, atlas-cloud-api NOTE: cloud API not in stack) | — |

REDUNDANT skip per task: haidrrrry/claude-remotion-skill (own Remotion pipeline proven),
15-repo list (superseded), agentskillshub/zhuyansen (grading index only, not banked).
Security: zero network-capable file banked (find on sh/py/js = empty); all clones
shallow depth-1; grade-before-install honored; stop-loss 0 modules this phase.
All banked for FUTURE renders (product-demo / explainer / hand-drawn / Vox genres);
nothing integrated into p37-render or p39 render path (M3 additive-only).

## PHASE 41 (2026-11-30) — video-shotcraft FIRST PRODUCTION USE
- `components/adopted/video-shotcraft` (Apache-2.0, banked Ph39) drove the v41
  Porsche 911 GT3 cinematic reel: shot grammar (beat-synced cuts on the native
  grid, 2.5D push/pull/pan camera, whip-blur transitions, film SFX placement).
- New additive render path `components/p41-car-render/` (car/product genre);
  p37-render + p39-render untouched (M3).


# Phase 63 B3 — Blender MCP layer adoption (additive, engine lock intact)

| repo | grade | license | adopted | denied/dropped |
|------|-------|---------|---------|----------------|
| ahujasid/blender-mcp (pip blender-mcp 2.0.0, "renamed to mcp-for-blender") | A- | MIT (LICENSE + LICENSE-MIT verified) | addon.py socket server (localhost:8765) + src/ MCP stdio server; driven ONLY via execute_code/get_scene_info over the local socket | PolyHaven asset-fetch helpers NEVER invoked (network surface logged in ADOPTION-NOTE); Docker/installers skipped |
| arjun988/blender-skills | A | MIT (verified LICENSE) | 94-skill reference pack banked wholesale (docs/decision trees; blender-director routing + camera-cinematography/rendering specs used for F23.1 move construction) | none (zero executable network code) |

Grade method: our own C7 adoption rubric (zhuyansen/agentskillshub requested by the
directive is UNREACHABLE from this sandbox — repo not found without auth; logged REF-ONLY
per PL7 honesty). Blender 4.3.2 = blender.org tarball (B1 fallback path; apt candidate
existed but sandbox has no root). License-log: both repos MIT verified.
