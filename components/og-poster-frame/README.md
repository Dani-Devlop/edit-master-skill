# components/og-poster-frame/ — OG POSTER FIRST-FRAME (PHASE 70 SK1, standing)

Reusable module `og_poster_frame.py`:

| Function | Purpose |
|---|---|
| `build_poster_head(poster_png, out, fps=24)` | 1-frame h264 High/yuv420p clip, params matched to the master (crf 14 for probe fidelity) |
| `pad_audio_exact(wav_in, wav_out, n, fps=24)` | prepend EXACTLY round(sr/fps)*n samples of digital silence (48000/24 = 2000/frame) |
| `prepend_and_mux(head, content, padded, out)` | concat -c copy (keyframe-aligned) + AAC 192k +faststart + iterative alimiter TP fix |
| `probe_poster_head(master, poster, n, pre_master)` | OG4 probes: frame0==poster MAD<=2, frameN==original frame0, frames +N, duration delta == N/fps |

## Usage
```python
from components.og_poster_frame.og_poster_frame import *
build_poster_head("poster_720x1280.png", "poster_head.mp4")
pad_audio_exact("mix.wav", "padded.wav", n_frames=1)
loud = prepend_and_mux("poster_head.mp4", "content.mp4", "padded.wav", "master.mp4")
probes = probe_poster_head("master.mp4", "poster_720x1280.png", 1, pre_master="content.mp4")
assert probes["pass"] and loud["true_peak"] <= -1.5
```

## Locked rules (PHASE 70)
- N = 1 DEFAULT (owner knob 1..3 via the standing ask-user question); frame = 41.7ms @24fps, imperceptible.
- The audio pad is sample-exact -> original A/V sync preserved after the pad.
- TP overshoot from shifted AAC encoder state is fixed with alimiter peak-shave, `level=disabled`
  (never auto-level; same fix pattern as v69 s8b).
- Assert suite adjustments: OG5 loop-seam vs frameN (poster skipped), G2 empty-frame scan starts at
  frameN (poster = full graphic, asserted as such), B1 margins + B6 no-letterbox apply to the poster,
  C1 events +1 logged.

First proven run: v70 (720x1280@24 master, N=1): frame0 MAD 1.368, seam MAD 0.000, frames +1,
samples +2000, POST-AAC I=-14.0 / TP=-1.5 (alimiter -1.55dB).
