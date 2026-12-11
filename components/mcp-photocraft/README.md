# components/mcp-photocraft/ — PhotoCraft MCP wrapper + locked fallback (PHASE 70 SK3)

## Contract (if the MCP is exposed)
PhotoCraft is the PRIMARY image-craft service for poster/thumbnail work:
- **face enhance** — mild contrast/color/sharpness on the face crop (skin-preserving)
- **cutout** — subject matting for composite posters (bg swap)
- **composite** — face layer over designed bg
- **contrast boost** — final CTR contrast pass

Invocation shape (when exposed):
```json
{"tool": "photocraft", "op": "enhance|cutout|composite|contrast",
 "in": "<asset>", "params": {...}}
```

## Sandbox probe result (honest log, PHASE 70)
- Probe: env vars, MCP config files, available tool lists -> **PhotoCraft MCP NOT exposed**
  in this sandbox (same finding as FilmCraft/MotionCraft in v68/v69).
- Per the ENGINE-LOCK fallback rule the work was done as **PIL/cv2 fallback**:
  - face enhance = `PIL ImageEnhance` (Contrast 1.06 / Color 1.06 / Sharpness 1.18, Lanczos4 upscale)
  - cutout = NOT needed for the v70 layout (face fills the frame; no bg swap)
  - composite = `PIL alpha_composite` for plates/badges
  - contrast = measured on decoded pixels (WCAG ratio in the manifest)
- Fallback provenance stays in the manifest (`"mcp": {"photocraft": "NOT exposed -> PIL fallback"}`).

## Rule
Never swap the renderer and never reach for a paid API. If PhotoCraft appears in a future
sandbox, route through this wrapper and re-log the probe result.
