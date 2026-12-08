# blender-mcp (ahujasid/blender-mcp) — ADOPTION NOTE (PHASE 63 B2)

- Banked: addon.py (socket server for Blender, MIT) + src/ (MCP stdio server, pip
  blender-mcp 2.0.0 "renamed to mcp-for-blender") + LICENSE + README.
- Used ONLY as: Blender addon socket server on localhost:8765 (JSON protocol), driven
  by our own client with `execute_code` / `get_scene_info`. Run headless via Xvfb
  (addon refuses `blender -b` by design; Xvfb is the addon-recommended path).
- NETWORK SURFACE: the addon ships PolyHaven asset-fetch helpers (POLYHAVEN_API_BASE).
  Our pipeline NEVER invokes them (execute_code only, scene built from local files).
- Engine lock: Blender = OPTIONAL 3D layer (F23) — Remotion 4.0.547 stays PRIMARY.
- Verified live (PHASE 63 B2): get_scene_info + execute_code -> Cycles CPU test render,
  320x568 PNG non-blank; then two F23 scenes rendered through the same bridge.
- tests/ NOT banked (upstream test fixtures contain dummy PEM blocks that trip secret
  scans; rejection logic is upstream's concern — our bank is the socket server + server).
