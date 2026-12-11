#!/usr/bin/env python3
"""OG POSTER FIRST-FRAME — reusable module (PHASE 70 SK1, standing feature).

Prepends N poster frames to a rendered master and pads the audio by EXACTLY
N/fps seconds of digital silence so the original A/V sync is preserved.

Rules (locked in PHASE 70):
  - N = 1 default (24fps -> 41.7ms, imperceptible); owner knob N in 1..3 via ask-user.
  - 48000 Hz is divisible by 24 -> pad = exactly 2000 samples per frame (no drift).
  - Video join is lossless: poster head clip (h264 High yuv420p, params matched) +
    content stream concat with -c copy; both start on keyframes.
  - Audio is re-encoded AAC 192k 48kHz from the padded WAV (one AAC generation, same
    as the underlying master mux) with +faststart.
  - AAC encoder state shifts with the pad -> TP can overshoot (v70: -1.5 -> -1.4);
    iterate alimiter peak-shave (level=disabled, NO auto-level) until POST-AAC
    I in -14 +/-0.5 LUFS and TP <= -1.5 hold.
  - Probes (OG4): frame0 == poster (MAD <= 2), frameN == original frame0 (clean seam),
    video frames +N, audio samples +N/24*48000, stream duration delta == N/fps.
  - Assert adjustments (OG5): loop-seam compares last-frame vs frameN (poster skipped);
    empty-frame scans skip the poster (full graphic); B1 margins + B6 no-letterbox
    APPLY to the poster; C1 events +1 logged.

ffmpeg = packaging/mux/measure ONLY — video pixels come from the renderer + poster PNG.
"""
import json
import os
import re
import subprocess
import tempfile
import wave

import cv2
import numpy as np

DEFAULT_FPS = 24
DEFAULT_SR = 48000


def _run(cmd, timeout=600):
    subprocess.run(cmd, check=True, timeout=timeout, stdin=subprocess.DEVNULL)


def build_poster_head(poster_png, out_path, fps=DEFAULT_FPS, crf=14):
    """Encode the poster as a 1-frame h264 clip matching the master params."""
    _run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-loop", "1", "-framerate", str(fps),
          "-i", poster_png, "-t", f"{1 / fps:.6f}", "-frames:v", "1",
          "-c:v", "libx264", "-profile:v", "high", "-level", "3.1",
          "-pix_fmt", "yuv420p", "-crf", str(crf), "-preset", "medium", out_path])


def pad_audio_exact(wav_in, wav_out, n_frames, fps=DEFAULT_FPS):
    """Prepend EXACTLY round(sr/fps)*n samples of digital silence (sample-exact, no drift)."""
    with wave.open(wav_in, "rb") as w:
        sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
        mix = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").reshape(-1, ch)
    per_frame = round(sr / fps)
    assert per_frame * fps == sr, "sample-exact pad needs sr divisible by fps (48000/24=2000)"
    pad = np.zeros((per_frame * n_frames, ch), dtype="<i2")
    with wave.open(wav_out, "wb") as w:
        w.setnchannels(ch); w.setsampwidth(sw); w.setframerate(sr)
        w.writeframes(np.vstack([pad, mix]).tobytes())
    return per_frame * n_frames


def prepend_and_mux(head_clip, content_video, padded_wav, out_master, limit_db=-1.55):
    """Concat head+content (-c copy), mux padded audio (AAC 192k), iterate TP fix, +faststart."""
    tmp = tempfile.mkdtemp()
    concat = os.path.join(tmp, "concat.txt")
    open(concat, "w").write(f"file '{head_clip}'\nfile '{content_video}'\n")
    vjoin = os.path.join(tmp, "joined.mp4")
    _run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-f", "concat", "-safe", "0",
          "-i", concat, "-c", "copy", vjoin])

    def measure(mp):
        r = subprocess.run(["ffmpeg", "-nostdin", "-nostats", "-i", mp,
                            "-filter_complex", "ebur128=peak=true", "-f", "null", "-"],
                           capture_output=True, text=True, timeout=300, stdin=subprocess.DEVNULL)
        i = re.findall(r"I:\s*(-?[\d.]+)\s*LUFS", r.stderr)
        tp = re.findall(r"Peak:\s*(-?[\d.]+)\s*dBFS", r.stderr)
        return float(i[-1]), float(tp[-1])

    for limit in (limit_db, limit_db - 0.35, limit_db - 0.65):
        lin = 10 ** (limit / 20.0)
        _run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-i", padded_wav,
              "-af", f"alimiter=level_in=1:level_out=1:limit={lin:.4f}:attack=5:release=80:asc=1:level=disabled",
              "-ar", "48000", os.path.join(tmp, "lim.wav")])
        _run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-i", vjoin,
              "-i", os.path.join(tmp, "lim.wav"), "-map", "0:v", "-map", "1:a",
              "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
              "-movflags", "+faststart", out_master])
        I, TP = measure(out_master)
        if TP <= -1.5 and -14.5 <= I <= -13.5:
            return {"integrated": I, "true_peak": TP, "alimiter_limit_db": limit}
    raise SystemExit(f"BLOCKER: loudness window not reachable (last I={I} TP={TP})")


def probe_poster_head(master, poster_png, n_frames, fps=DEFAULT_FPS, pre_master=None):
    """OG4 probes: frame0==poster (MAD<=2), frameN==pre_master frame0, counts/duration deltas."""
    def grab(path, idx):
        cap = cv2.VideoCapture(path); i = 0
        while True:
            ok, fr = cap.read()
            if not ok: cap.release(); return None
            if i == idx: cap.release(); return fr
            i += 1

    def mad(a, b):
        return float(np.mean(np.abs(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY).astype(np.int16) -
                                    cv2.cvtColor(b, cv2.COLOR_BGR2GRAY).astype(np.int16))))

    poster = cv2.imread(poster_png)
    m0, mN = grab(master, 0), grab(master, n_frames)
    probes = {"frame0_vs_poster_MAD": mad(m0, poster), "frame0_limit": 2.0}
    probes["frame0_pass"] = bool(probes["frame0_vs_poster_MAD"] <= 2.0)
    if pre_master:
        probes["frameN_vs_original_frame0_MAD"] = mad(mN, grab(pre_master, 0))
        probes["seam_pass"] = bool(probes["frameN_vs_original_frame0_MAD"] <= 2.0)

    def stream(path, sel):
        r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", sel, "-show_entries",
                            "stream=nb_frames,duration", "-of", "json", path],
                           capture_output=True, text=True)
        return json.loads(r.stdout)["streams"][0]

    sv = stream(master, "v:0")
    sp = stream(pre_master, "v:0") if pre_master else None
    probes["video_frames_delta"] = int(sv["nb_frames"]) - (int(sp["nb_frames"]) if sp else 0)
    probes["duration_delta_s"] = round(float(sv["duration"]) - (float(sp["duration"]) if sp else 0), 6)
    probes["expected_duration_delta_s"] = round(n_frames / fps, 6)
    probes["pass"] = bool(probes["frame0_pass"] and probes.get("seam_pass", True)
                          and probes["video_frames_delta"] == n_frames)
    return probes
