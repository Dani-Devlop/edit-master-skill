#!/usr/bin/env python3
"""Phase 33 — crop proofs + contact sheet + cover, decoded from the FINAL file.
Builds:
  cover_T1_v26b.jpg              = frame 0 (full res)
  contact_sheet_T1_v26b.jpg      = 12 tiles (all scene families) 4x3
  proof_crop_index_T1_v26b.jpg   = labeled crop proofs (claims -> pixel truth)
Writes proof index JSON with sha256 of FINAL.
Usage: p33_proofs.py <final_mp4> <workdir>"""
import os, sys, json, hashlib
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

FINAL, WORK = sys.argv[1], sys.argv[2]
os.makedirs(WORK, exist_ok=True)
cap = cv2.VideoCapture(FINAL)
FPS = cap.get(cv2.CAP_PROP_FPS) or 30.0

def frame_at(t):
    cap.set(cv2.CAP_PROP_POS_FRAMES, max(0, int(t * FPS)))
    ok, fr = cap.read()
    return Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)) if ok else None

f0 = frame_at(0.03)
f0.save(f"{WORK}/cover_T1_v26b.jpg", quality=92)

# sha256 of FINAL
h = hashlib.sha256()
with open(FINAL, "rb") as f:
    for chunk in iter(lambda: f.read(1 << 20), b""):
        h.update(chunk)
sha = h.hexdigest()

# ---- contact sheet: 12 scene tiles ----
tiles_t = [0.10, 1.00, 2.40, 3.10, 4.40, 6.40, 8.00, 9.60, 12.20, 15.00, 17.00, 21.20,
           22.60, 24.20, 26.20, 27.90]
tiles_t = tiles_t[:12]
TW, TH = 270, 480
sheet = Image.new("RGB", (TW * 4, TH * 3), (10, 10, 12))
dsh = ImageDraw.Draw(sheet)
for i, t in enumerate(tiles_t):
    fr = frame_at(t)
    if fr is None:
        continue
    tile = fr.resize((TW, TH), Image.LANCZOS)
    sheet.paste(tile, ((i % 4) * TW, (i // 4) * TH))
    dsh.rectangle([(i % 4) * TW, (i // 4) * TH, (i % 4) * TW + TW - 1, (i // 4) * TH + TH - 1],
                  outline=(40, 40, 44), width=1)
    dsh.text(((i % 4) * TW + 8, (i // 4) * TH + TH - 22), f"t={t:.2f}s", fill=(216, 243, 74))
sheet.save(f"{WORK}/contact_sheet_T1_v26b.jpg", quality=90)

# ---- crop proof index (claims -> crops from DELIVERED file) ----
CLAIMS = [
    ("WC2 hook occlusion: type BEHIND performer head (B2/LF3)", 1.30, (60, 560, 1020, 900)),
    ("G1 letter-spacing: slam word uniform (natural advance)", 0.40, (100, 560, 1000, 880)),
    ("G1 karaoke spaces: caption words spaced (font space gap)", 15.40, (180, 1420, 900, 1610)),
    ("LF2 video-in-card: live window inside band (listicle)", 6.60, (760, 40, 1080, 470)),
    ("WC3 cutout depth: contact shadow + rim (paint scene)", 12.40, (240, 620, 900, 1500)),
    ("G4 collision fix: pill clear of lowered cutout heads", 9.60, (60, 1150, 1020, 1560)),
    ("G3/G5 arrow: re-routed, hits homicide keyword, no face", 21.40, (0, 700, 560, 1200)),
    ("WC4 counter tissue: odometer+ring filled, no empty box", 9.80, (250, 550, 830, 1300)),
    ("M1 persp3d type + WC4 DOF/tissue", 24.20, (100, 480, 980, 1180)),
    ("G6 end card: filled canvas, content only (no test labels)", 26.60, (0, 0, 1080, 1080)),
]
CW, CH = 720, 400
cols, rows = 2, (len(CLAIMS) + 1) // 2
idx = Image.new("RGB", (CW * cols + 20, (CH + 44) * rows + 20), (14, 14, 16))
di = ImageDraw.Draw(idx)
try:
    fnt = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 17)
except Exception:
    fnt = ImageFont.load_default()
claims_json = []
for i, (claim, t, (x0, y0, x1, y1)) in enumerate(CLAIMS):
    fr = frame_at(t)
    if fr is None:
        continue
    crop = fr.crop((x0, y0, x1, y1))
    w, h = crop.size
    s = min(CW / w, CH / h)
    crop = crop.resize((int(w * s), int(h * s)), Image.LANCZOS)
    cx, cy = (i % cols) * (CW + 20) + 10, (i // cols) * (CH + 44) + 34
    di.text(((i % cols) * (CW + 20) + 10, (i // cols) * (CH + 44) + 6), f"[{i+1}] {claim}",
            fill=(216, 243, 74), font=fnt)
    idx.paste(crop, (cx, cy))
    di.rectangle([cx, cy, cx + crop.width - 1, cy + crop.height - 1], outline=(60, 62, 66), width=1)
    claims_json.append({"n": i + 1, "claim": claim, "t": t, "box": [x0, y0, x1, y1]})
idx.save(f"{WORK}/proof_crop_index_T1_v26b.jpg", quality=90)
json.dump({"final": os.path.basename(FINAL), "sha256": sha,
           "fps": FPS, "claims": claims_json},
          open(f"{WORK}/proof_index_T1_v26b.json", "w"), indent=1)
print(f"PROOFS: cover + contact sheet ({len(tiles_t)} tiles) + {len(CLAIMS)} crop claims "
      f"| sha256 {sha[:16]}... -> {WORK}")
