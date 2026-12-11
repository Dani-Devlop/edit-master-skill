# components/p70-render/ — PHASE 70 v70 (v69 verdict fixes + OG poster first-frame)

## What changed vs v69
1. **N2 verdict fix (owner R3)** — the phone mask-wipe at comp 164 (demo enter, ~6.83s) is
   REPLACED by a whip (dir 1, dur 6 = the whip-931/1623 grammar: scale-compensated pan +
   MO1 directional velocity blur + V4 chromatic aberration window 164-170).
   Implementation = composition-level override inside `Event69.tsx` (`makeEvent69`):
   the SHARED v57.1 EDL file stays untouched (v66/v68 baseline lock), the override is
   scoped to Event69A. Applied as a SEGMENT SPLICE: only chunk 1 (frames 0-727) re-rendered,
   chunks 2/3 reused byte-identical. Audio untouched (the whoosh SFX at f156 serves both
   transition types identically — s6_mix69.py lines 131/134).
2. **OG poster first-frame (standing feature)** — N=1 poster frame prepended at PACKAGING
   level (NOT in the composition): `components/og-poster-frame/og_poster_frame.py`
   (poster head clip + sample-exact 2000-sample audio pad + faststart mux + TP fix + OG4
   probes). Assert adjustments per OG5.

## Files
| File | Role |
|---|---|
| `Event69.tsx` | v70 render source (v69 + N2 whip override + ABERR whip-164 window) |
| `poster70.py` | OG poster build (PIL fallback per TH1-TH4; PhotoCraft/VectorCraft MCP not exposed — logged) |
| `mask_srt70.py` | MO1 blur mask with whip-164 + SRT/VTT re-timed +N/24s (OG pad) |
| `og70.py` | OG2-OG5 packaging + probes + loudness POST-AAC + ambient re-verify |
| `assert70.py` | 39-assert suite (G/C/B/M4/V/T + MO1 + TX1 + A1-A5 + TX2/TX3 + OG4/OG5/N2/TH2) + guard [v69|v70] |

## v70 delivery facts (proven run)
- master 91.042s (2185 frames = 2184 + 1 poster head) 720x1280@24, 28.3MB,
  sha 7075c1f0…011d25b
- POST-AAC I=-14.0 LUFS / TP=-1.5 (alimiter -1.55dB after pad-induced encoder-state shift)
- OG4: frame0 vs poster MAD 1.368 (<=2), frameN vs original frame0 MAD 0.000 (bit-perfect seam),
  frames +1, samples +2000
- guard [v69|v70]: outside comps 164-171 max diff 1.192 (rasterizer floor); whip signal 25.71
- asserts 39/39 PASS; room tone p25 -54.9 dBFS (ambient=REMOVE holds)
