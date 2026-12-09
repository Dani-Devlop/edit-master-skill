# OPENHIGGSFIELD EVALUATION — PHASE 65 (2026-12-09)

Target: github.com/wide-trace/open-higgsfield @ main (pushed 2026-09-17, 7,973 stars) —
open-source Next.js 16 studio front-end for generation platforms. Companion skills repo
mojomast/open-higgsfield-skills exists (HTTP 200). Hosted studio: openhiggsfield.ai (not used).

## OH1 — SELF-HOST: PASS
- `npm install` (63 packages, 17s), `next dev --port 3000` headless -> HTTP 200, composer UI loads.
- Booted with `NEXT_TELEMETRY_DISABLED=1` (hardening; boot log shows 0 telemetry lines).
- Evidence: p65_evidence/oh1_studio_boot.png.

## OH2 — LICENSE GATE: FAIL (unresolved)
- LICENSE file: 404 (GitHub API license: None). Issue #2 "No LICENSE file — please clarify
  licensing" OPEN as of this session.
- Log: **license-unresolved; owner personal-use acceptance only**. Commercial use BLOCKED until a
  license appears. Re-check every session.

## OH3 — FREE-ONLY GATE: FAIL (zero free models)
- Catalog: 38 models (25 catalog modules): Kling 2.5/3 (Turbo/Std/Pro)/O1/O3, Seedance 2/2.5
  (Edit/Extend), Wan 2.6/2.7/3/3-prime, LTX 2.5 Fast/Pro, MiniMax H3/Hailuo 2.3, PixVerse 6,
  Soul/Soul Cinema, Grok Imagine, Flux 2/3, Ideogram 4, Recraft 4.1, Qwen Image 3, Z-Image Turbo,
  Happy Horse 1/1.1, Dop.
- Every model routes through src/generation/to-platform.ts using the USER'S OWN platform key
  (id:secret, httpOnly cookie "api_key", server action). There is NO local/inference path, no
  no-key demo mode: on boot the studio opens a MANDATORY "API key" dialog (Save key disabled
  until input) — screenshot evidence p65_evidence/oh3_key_modal.png.
- Models reachable WITHOUT any paid API key: **ZERO**. All 30 video models = SKIP + log (paid
  platform API behind the studio). Official Higgsfield app/API (pay-as-you-go) = BANNED by
  standing NO-PAID-SERVICES rule.

## OH4 — CAPABILITY GATE: NOT RUNNABLE (blocked by OH3)
- (a) camera-move on owner footage (dolly-zoom/orbit/bullet-time), (b) image-to-video,
  (c) text-free output: all require a paid generation key; none executed.
- Scores: N/A across all three (0 free models). No clips produced; no capability claims made.

## OH5 — VERDICT: FAIL -> F22 fallback activated
- PASS conditions not met (free-only gate + capability gate both blocked).
- Fallback ladder engaged: **F22 2.5D camera moves** (crash-zoom / dolly counter-zoom /
  orbit-parallax; the grammar proven in v57.1), zero Blender, zero paid API.
- Technique proof shipped to Telegram this phase: 3 hero moments (screen-demo reveal, "views
  dropping", hand-compare) from the SOURCE video, 14.1s @720x1280/24, labeled NOT-master.
  p65 evidence: proof_strip.jpg (B1 edge-crop / B6 letterbox checks pass by construction).
- If a free tier or local-model path appears: re-run OH3/OH4 before any adoption; even then the
  role is CLIP-SUPPLY ONLY — max 3 hero moves per video, 2-4s each, at Murch-scored beats,
  fidelity tier logged, clips pass BANNED-list asserts before splice (they never own timeline,
  captions, or text — ENGINE LOCK).

## OH6 — SECURITY: CLEAN (with hardening)
- Code scan of src/: zero telemetry/analytics/exfil hooks (telemetry|analytics|posthog|mixpanel|
  sentry|track = 0 hits); zero hardcoded external endpoints in the generation path (requests go
  to the user-configured platform).
- Sandbox network log during the self-host session: 28 requests, ALL localhost or inline data-URIs
  (agent-browser network log). No outbound calls.
- Hardening applied: NEXT_TELEMETRY_DISABLED=1 on boot.

## ADOPTION DECISION
NOT ADOPTED. Re-evaluate only when BOTH: (1) LICENSE lands (issue #2 closed) AND (2) a
free/no-key generation path exists locally. Until then: Remotion 4.0.547 PRIMARY + F22 2.5D
fallback; Blender DIY FROZEN.
