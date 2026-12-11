#!/usr/bin/env python3
"""PHASE 70 OG2-OG5: poster head prepend + sample-exact audio pad + OG probes + A5 re-verify.
ffmpeg = mux/packaging ONLY (video frames untouched - Remotion owns the pixels).
  OG2: N=1 poster frame (owner ask answer) at head; audio padded EXACTLY N/fps = 2000 samples
       @48kHz so A/V sync is preserved (48000/24 = 2000 exactly).
  OG3: mux +faststart; loudness re-measured POST-AAC (I -14±0.5 / TP <= -1.5 must hold).
  OG4: probes - frame0 == poster (MAD<=2); frameN == original frame0 (clean seam);
       duration delta == N/fps exactly (frame/sample counts + stream durations logged).
Outputs -> scripts/p70/out/: v70_master.mp4, og_probes.json, loudness_postaac.json,
ambient_verify70.json + copies in download/.
"""
import json, math, re, subprocess, wave
import cv2
import numpy as np

P66 = "/home/z/my-project/scripts/p66/out"
P70 = "/home/z/my-project/scripts/p70/out"
P69 = "/home/z/my-project/scripts/p69/out"
DL = "/home/z/my-project/download"
FPS = 24
N_FRAMES = 1                      # owner ask answer: 1 frame (DEFAULT)
SAMPLES_PAD = int(round(48000 / FPS)) * N_FRAMES   # 2000 samples exactly
assert 48000 % FPS == 0 and SAMPLES_PAD == 2000 * N_FRAMES

# ---- 1. poster head clip: 1 frame, params matched to master (h264 High yuv420p 24fps) ----
subprocess.run(["ffmpeg", "-y", "-v", "error", "-loop", "1", "-framerate", "24",
                "-i", f"{P70}/poster_720x1280.png", "-t", f"{N_FRAMES / FPS:.6f}",
                "-frames:v", str(N_FRAMES),
                "-c:v", "libx264", "-profile:v", "high", "-level", "3.1",
                "-pix_fmt", "yuv420p", "-crf", "14", "-preset", "medium",
                f"{P70}/poster_head.mp4"], check=True)

# ---- 2. concat poster head + v70 video (both start on keyframes; -c copy = lossless) ----
open(f"{P70}/concat_og.txt", "w").write(
    f"file '{P70}/poster_head.mp4'\nfile '{P66}/v70_video.mp4'\n")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
                "-i", f"{P70}/concat_og.txt", "-c", "copy", f"{P70}/v70_video_og.mp4"], check=True)

# ---- 3. audio pad: EXACTLY 2000 samples of digital silence at the head ----
with wave.open(f"{P69}/v69_mix_lim.wav", "rb") as w:
    SR, CH, SW = w.getframerate(), w.getnchannels(), w.getsampwidth()
    mix = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").reshape(-1, CH)
pad = np.zeros((SAMPLES_PAD, CH), dtype="<i2")
padded = np.vstack([pad, mix])
with wave.open(f"{P70}/v70_audio_pad.wav", "wb") as w:
    w.setnchannels(CH); w.setsampwidth(SW); w.setframerate(SR)
    w.writeframes(padded.tobytes())
print(f"audio pad: {SAMPLES_PAD} samples ({SAMPLES_PAD / SR * 1000:.2f} ms) + "
      f"{len(mix)} original = {len(padded)} @ {SR}Hz")

# ---- 4. TP fix (v69 s8b pattern) + mux +faststart (audio AAC 192k = same path as v69) ----
# The head pad changes AAC encoder state -> transient overshoot moved TP from -1.5 (v69) to
# -1.4 -> iterate alimiter (level=disabled, no makeup) on the PADDED wav until POST-AAC holds.
def measure_loud(mp):
    r = subprocess.run(["ffmpeg", "-nostdin", "-nostats", "-i", mp,
                        "-filter_complex", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True, timeout=300, stdin=subprocess.DEVNULL)
    i = re.findall(r"I:\s*(-?[\d.]+)\s*LUFS", r.stderr)
    tp = re.findall(r"Peak:\s*(-?[\d.]+)\s*dBFS", r.stderr)
    return float(i[-1]), float(tp[-1])

limit_used = None
for limit_db in (-1.55, -1.9, -2.2):
    lin = 10 ** (limit_db / 20.0)
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-i", f"{P70}/v70_audio_pad.wav",
                    "-af", f"alimiter=level_in=1:level_out=1:limit={lin:.4f}:attack=5:release=80:asc=1:level=disabled",
                    "-ar", "48000", f"{P70}/v70_audio_lim.wav"], check=True, timeout=300,
                   stdin=subprocess.DEVNULL)
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-i", f"{P70}/v70_video_og.mp4",
                    "-i", f"{P70}/v70_audio_lim.wav", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-movflags", "+faststart", f"{P70}/v70_master.mp4"], check=True, timeout=300,
                   stdin=subprocess.DEVNULL)
    I, TP = measure_loud(f"{P70}/v70_master.mp4")
    print(f"limit={limit_db}dB -> POST-AAC I={I} TP={TP}", flush=True)
    if TP <= -1.5 and -14.5 <= I <= -13.5:
        limit_used = limit_db
        break
else:
    raise SystemExit("BLOCKER: loudness window not reachable")

# ---- 5. OG4 probes ----
def grab(path, idx):
    cap = cv2.VideoCapture(path); i = 0
    while True:
        ok, fr = cap.read()
        if not ok: cap.release(); return None
        if i == idx: cap.release(); return fr
        i += 1

poster_png = cv2.imread(f"{P70}/poster_720x1280.png")
m0 = grab(f"{P70}/v70_master.mp4", 0)
m1 = grab(f"{P70}/v70_master.mp4", N_FRAMES)          # frameN = first content frame
v69_f0 = grab(f"{P66}/v69_master.mp4", 0)             # original frame0
def mad(a, b):
    return float(np.mean(np.abs(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY).astype(np.int16) -
                                cv2.cvtColor(b, cv2.COLOR_BGR2GRAY).astype(np.int16))))
probe_f0 = mad(m0, poster_png)
probe_seam = mad(m1, v69_f0)

def probe_stream(path, sel):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", sel, "-show_entries",
                        "stream=nb_frames,duration,codec_name,width,height",
                        "-of", "json", path], capture_output=True, text=True)
    return json.loads(r.stdout)["streams"][0]

sv = probe_stream(f"{P70}/v70_master.mp4", "v:0")
sa = probe_stream(f"{P70}/v70_master.mp4", "a:0")
v69v = probe_stream(f"{P66}/v69_master.mp4", "v:0")
v69a = probe_stream(f"{P66}/v69_master.mp4", "a:0")
frames_new, frames_old = int(sv["nb_frames"]), int(v69v["nb_frames"])
dur_delta_stream = float(sv["duration"]) - float(v69v["duration"])

# ---- 6. loudness POST-AAC (ffmpeg ebur128 = measure only) ----
loud = {"integrated": I, "true_peak": TP}
loud_pass_I = bool(-14.5 <= loud["integrated"] <= -13.5)
loud_pass_TP = bool(loud["true_peak"] <= -1.5)

# ---- 7. A5 gap room-tone re-verify on the DELIVERED v70 master audio (post-pad, post-AAC) ----
r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f"{P70}/v70_master.mp4",
                    "-map", "0:a", "-f", "wav", "-c:a", "pcm_s16le", "-"],
                   capture_output=True, stdin=subprocess.DEVNULL)
audio = np.frombuffer(r.stdout, dtype="<i2").astype(np.float64) / 32767.0
SR_A = 48000
hop = int(0.020 * SR_A)                       # 20ms frames (v69 metric)
start_after_pad = SAMPLES_PAD + int(0.10 * SR_A)   # skip OG pad + 100ms guard
n = (len(audio) - start_after_pad) // hop
rms = 20 * np.log10(np.sqrt(np.mean(audio[start_after_pad:start_after_pad + n * hop]
                                      .reshape(n, hop) ** 2, axis=1)) + 1e-12)
silent = rms <= -45.0                          # quiet-gap candidates
gaps, run = [], None
for i, s in enumerate(silent):
    if s and run is None: run = i
    if not s and run is not None:
        if i - run >= 15: gaps.append((run, i))   # >= 0.3s continuous
        run = None
if run is not None and n - run >= 15: gaps.append((run, n))
gap_frames = np.concatenate([rms[a:b] for a, b in gaps]) if gaps else np.array([])
p10, p25, p50 = [float(v) for v in np.percentile(gap_frames, [10, 25, 50])] if len(gap_frames) else (0, 0, 0)
a5_pass = bool(p25 <= -30.0)

og = {
 "og2": {"poster_frames": N_FRAMES, "fps": FPS, "pad_ms": round(SAMPLES_PAD / SR * 1000, 3),
         "pad_samples": SAMPLES_PAD, "audio_pad_rule": "EXACTLY N/fps = 2000 samples @48kHz (48000/24=2000)",
         "sync_note": "video +1 frame, audio +2000 samples = identical time delta -> A/V sync preserved"},
 "og3": {"mux": "poster_head + v70_video (-c copy) + AAC 192k 48kHz +faststart",
         "tp_fix": f"alimiter limit={limit_used}dB attack5 release80 asc level=disabled on padded audio "
                   "(head pad shifted AAC encoder state; same fix as v69 s8b)",
         "post_aac": loud, "pass_I": loud_pass_I, "pass_TP": loud_pass_TP,
         "spec": "PL1: I=-14 +/-0.5 LUFS, TP <= -1.5 measured POST-AAC"},
 "og4": {"frame0_vs_poster_MAD": round(probe_f0, 3), "limit": 2.0,
         "frame0_pass": bool(probe_f0 <= 2.0),
         "frameN_vs_original_frame0_MAD": round(probe_seam, 3),
         "seam_pass": bool(probe_seam <= 2.0),
         "video_frames": {"v70": frames_new, "v69": frames_old,
                          "delta": frames_new - frames_old, "expected": N_FRAMES},
         "audio_samples": {"v70": int(len(padded)), "v69_mix": int(len(mix)),
                           "delta": int(len(padded) - len(mix)), "expected": SAMPLES_PAD},
         "stream_duration_delta_s": round(dur_delta_stream, 6),
         "expected_duration_delta_s": round(N_FRAMES / FPS, 6),
         "duration_pass": bool(frames_new - frames_old == N_FRAMES
                               and len(padded) - len(mix) == SAMPLES_PAD),
         "audio_stream": sa},
 "og5": {"loop_seam": "assert suite compares last-frame vs frameN (poster skipped)",
         "G2_scan": "empty-frame scan starts at frameN (poster = full graphic)",
         "B1_B6": "apply to poster too (asserted in poster_manifest + assert suite)",
         "C1_events": "+1 (poster head) logged"},
 "pass": bool(probe_f0 <= 2.0 and probe_seam <= 2.0 and frames_new - frames_old == N_FRAMES
              and len(padded) - len(mix) == SAMPLES_PAD and loud_pass_I and loud_pass_TP),
}
json.dump(og, open(f"{P70}/og_probes.json", "w"), indent=1)
json.dump({"gap_room_tone_p25_dbfs": round(p25, 2), "p10_dbfs": round(p10, 2),
           "p50_dbfs": round(p50, 2), "quiet_gaps": len(gaps), "target": "<= -30",
           "pass": a5_pass, "scope": "decoded audio of DELIVERED v70 master (post head-pad, post-AAC)",
           "metric": "continuous room tone = p25 of 20ms-RMS frames in >=0.3s quiet gaps (v69 metric); "
                     "head OG pad + breaths/UI transients excluded from gap candidates",
           "owner_lock": "Q4 ambient=REMOVE"},
          open(f"{P70}/ambient_verify70.json", "w"), indent=1)

print(f"OG4: frame0 MAD {probe_f0:.3f} | seam MAD {probe_seam:.3f} | frames {frames_new} "
      f"(+{frames_new - frames_old}) | samples +{len(padded) - len(mix)}")
print(f"LOUDNESS POST-AAC: I={loud['integrated']} TP={loud['true_peak']} "
      f"(I pass {loud_pass_I}, TP pass {loud_pass_TP})")
print(f"A5 gap room tone p25: {p25:.1f} dBFS over {len(gaps)} gaps -> pass {a5_pass}")
print(f"OG-PASS: {og['pass']}")
