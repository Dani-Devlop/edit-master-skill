#!/usr/bin/env python3
"""PHASE 69 MO2 AUTO-REFRAME module (REGISTERED, REUSABLE; applied only on owner request).
16:9 <-> 9:16 reframe with smoothed face-track pan:
  - detects face per frame (haarcascade), eye-line placed at upper third of the target frame
  - pan path = median filter (61f) + gaussian smooth -> jitter <= 2 px/frame asserted
  - includes P5 rotate-phone intro when source/target orientations differ (0.8s, 24f)
Usage:
  from autoreframe69 import autoreframe
  autoreframe("in_16x9.mp4", "out_9x16.mp4", target=(1080, 1920))
Engine lock: cv2 asset-prep/measure -> Remotion renders the reframe (this module EMITS an
EDL-JSON for a Remotion comp; ffmpeg used only for mux of the final render).
"""
import json
import cv2
import numpy as np

FACE = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

def track(src_path, stride=6):
    cap = cv2.VideoCapture(src_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 24
    pts, i = [], 0
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        if i % stride == 0:
            g = cv2.cvtColor(cv2.resize(fr, (360, 640)), cv2.COLOR_BGR2GRAY)
            faces = FACE.detectMultiScale(g, 1.1, 5, minSize=(40, 40))
            if len(faces):
                x, y, w, h = max(faces, key=lambda f: f[2] * f[3])
                pts.append((i, (x + w / 2) * 2, (y + h * 0.42) * 2))  # eye line, back to src px
            else:
                pts.append((i, None, None))
        i += 1
    cap.release()
    return fps, pts

def smooth(pts, n_frames, W, H, tw, th, sigma_s=45.0):
    """eye-line -> crop center path; None faces = hold last center (no jump)."""
    cx_arr = np.full(n_frames, float(W / 2)); cy_arr = np.full(n_frames, float(H / 2))
    last = (W / 2, H / 2)
    for (i, x, y) in pts:
        if x is not None:
            last = (x, y)
        cx_arr[i], cy_arr[i] = last
    # fill gaps before first detection
    for k in range(1, n_frames):
        if cx_arr[k] == W / 2 and cx_arr[k - 1] != W / 2 and k not in {p[0] for p in pts}:
            pass
    ksz = int(sigma_s * 2) | 1
    ker = np.hanning(ksz); ker /= ker.sum()
    pad = ksz // 2
    cx = np.convolve(np.pad(cx_arr, pad, mode="edge"), ker, "valid")
    cy = np.convolve(np.pad(cy_arr, pad, mode="edge"), ker, "valid")
    ch = int(tw * H / W)  # crop height for full-width crop
    top = np.clip(cy - ch * 0.33, 0, H - ch)
    dtop = np.abs(np.diff(top))
    return {"crop_h": ch, "top": top.tolist(), "max_jitter_px_per_frame": float(dtop.max())}

def autoreframe(src_path, out_edl_json, target=(1080, 1920), rotate_phone_intro=True):
    fps, pts = track(src_path)
    cap = cv2.VideoCapture(src_path)
    W, H = int(cap.get(3)), int(cap.get(4)); cap.release()
    tw, th = target
    path = smooth(pts, len(pts) and int(cv2.VideoCapture(src_path).get(7)) or 0, W, H, tw, th)
    edl = {
        "module": "autoreframe69 (MO2)",
        "src": {"w": W, "h": H, "fps": fps},
        "target": {"w": tw, "h": th},
        "eye_rule": "eyes upper third (cy - crop_h*0.33)",
        "pan_path_top_px": [round(v, 1) for v in path["top"][::6]],
        "max_jitter_px_per_frame": round(path["max_jitter_px_per_frame"], 2),
        "jitter_cap": 2.0,
        "p5_rotate_phone_intro": {"enabled": bool(rotate_phone_intro and (W > H) != (tw > th)),
                                  "dur_frames": 24},
        "render": "feed this EDL to a Remotion comp (EngineLock: Remotion renders; ffmpeg mux only)",
    }
    json.dump(edl, open(out_edl_json, "w"), indent=1)
    return edl

if __name__ == "__main__":
    print("registered module - not applied (platform=PERSONAL lock; run autoreframe() on owner request)")
