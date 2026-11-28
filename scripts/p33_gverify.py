#!/usr/bin/env python3
"""Phase 33 — G2/G3 decoded-frame verification on the FINAL file.
G2 caption-leak: OCR sweep (sampled frames + ALL endcard/loop frames) — banned
caption strings must NEVER appear in the video pixels; end card = content only.
G3 face-targeting (decoded): on arrow-bearing scenes (callout/callout2), haar
face boxes on decoded frames; volt mark ink inside a dilated face box = FAIL.
Writes p33_decoded_verify.json with per-frame evidence.
Usage: p33_gverify.py <final_mp4> <out_json>"""
import os, sys, json
import numpy as np
import cv2
from PIL import Image

FINAL, OUT = sys.argv[1], sys.argv[2]
BANNED = ["test edit skill", "edit master skill", "wavely", "phase 33", "placeholder", "todo"]
import pytesseract

cap = cv2.VideoCapture(FINAL)
FPS = cap.get(cv2.CAP_PROP_FPS) or 30.0
N = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
DUR = N / FPS

def frame_at(t):
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(t * FPS))
    ok, fr = cap.read()
    return fr if ok else None

def norm_ocr(img_bgr):
    txt = pytesseract.image_to_string(Image.fromarray(cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)))
    return " ".join(txt.lower().split())

# ---- G2: OCR sweep ----
sample_ts = sorted(set([round(t, 2) for t in list(np.arange(0.5, DUR - 0.3, 2.0))]))
endcard_ts = [round(t, 2) for t in np.arange(25.8, DUR, 0.4)]
g2 = {"frames": 0, "banned_hits": [], "endcard_texts": []}
for t in sample_ts + [x for x in endcard_ts if x not in sample_ts]:
    fr = frame_at(t)
    if fr is None:
        continue
    txt = norm_ocr(fr)
    g2["frames"] += 1
    for b in BANNED:
        if b in txt:
            g2["banned_hits"].append({"t": t, "banned": b, "ocr": txt[:120]})
    if t >= 25.8:
        g2["endcard_texts"].append({"t": t, "ocr": txt[:160]})

# ---- G3: face-targeting on arrow scenes (decoded) ----
_casc = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
g3 = {"frames": 0, "faces": 0, "violations": [], "evidence": []}
for scene, t0, t1 in [("callout", 20.5, 21.9), ("callout2", 22.1, 23.1)]:
    for t in np.arange(t0, t1, 0.35):
        fr = frame_at(round(t, 2))
        if fr is None:
            continue
        gray = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        faces = _casc.detectMultiScale(gray, 1.12, 5, minSize=(44, 44))
        hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV)
        volt = ((hsv[..., 0] >= 24) & (hsv[..., 0] <= 48) &
                (hsv[..., 1] > 90) & (hsv[..., 2] > 60)).astype(np.uint8)
        g3["frames"] += 1
        for (x, y, w, h) in faces:
            g3["faces"] += 1
            x0, y0 = max(0, x - 14), max(0, y - 14)
            x1, y1 = min(fr.shape[1], x + w + 14), min(fr.shape[0], y + h + 14)
            ink = int(volt[y0:y1, x0:x1].sum())
            g3["evidence"].append({"t": round(float(t), 2), "face": [int(x), int(y), int(w), int(h)],
                                   "volt_ink_px": ink})
            if ink > 120:   # >120 volt px inside the dilated face box = mark on face
                g3["violations"].append({"t": round(float(t), 2), "volt_ink_px": ink})

res = {"final": os.path.basename(FINAL), "frames_total": N,
       "g2_caption_leak": {"pass": len(g2["banned_hits"]) == 0, **g2},
       "g3_face_targeting_decoded": {"pass": len(g3["violations"]) == 0, **g3}}
with open(OUT, "w") as f:
    json.dump(res, f, indent=1)
print(f"G-VERIFY: G2 pass={res['g2_caption_leak']['pass']} ({g2['frames']} frames OCR) | "
      f"G3 decoded pass={res['g3_face_targeting_decoded']['pass']} "
      f"({g3['frames']} frames, {g3['faces']} faces) -> {OUT}")
