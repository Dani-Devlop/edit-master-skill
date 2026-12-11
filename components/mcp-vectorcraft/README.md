# components/mcp-vectorcraft/ — VectorCraft MCP wrapper + locked fallback (PHASE 70 SK3)

## Contract (if the MCP is exposed)
VectorCraft is the SECONDARY vector-ornament service for poster/thumbnail work:
- **badges** — accent chips/plates with rounded corners
- **arrows/pointers** — attention ornaments toward the face
- **shapes** — underlines, frames, accent bars
- **accent ornaments** — brand-color graphic accents

Invocation shape (when exposed):
```json
{"tool": "vectorcraft", "op": "badge|arrow|shape|ornament",
 "canvas": {"w": 720, "h": 1280}, "style": {"accent": "#E8833A"}}
```

## Sandbox probe result (honest log, PHASE 70)
- Probe: env vars, MCP config files, available tool lists -> **VectorCraft MCP NOT exposed**
  in this sandbox (same finding as FilmCraft/MotionCraft in v68/v69).
- Per the ENGINE-LOCK fallback rule the v70 ornaments were built as **PIL primitives**:
  - badge chip = `ImageDraw.rounded_rectangle` (dark fill + 3px accent outline)
  - underline = accent rounded bar inside the hook lockup
  - landscape accent bar + badge = same primitives on the 1200x630 layout
- Clutter cap respected: badge + underline are part of the 3-element budget
  (see docs/THUMB_CTR_DESIGN.md).

## Rule
Fallback provenance must stay in the manifest. If VectorCraft appears in a future sandbox,
route through this wrapper and re-log the probe result.
