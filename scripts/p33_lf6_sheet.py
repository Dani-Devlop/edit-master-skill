#!/usr/bin/env python3
"""Phase 33 — LF6 replica(live) HONEST evidence for v26b.
The only reachable reference = the RAW SOURCE MV (IG reference reels absent
since ingest; yt-dlp bot-blocked since 26.04 — NO fabricated match%).
Builds a side-by-side sheet (v26b edit | raw source at matched times) and
runs the blind critic x3 (critic_v22x3) — same protocol as Ph31 31.10.
Usage: p33_lf6_sheet.py <final_mp4> <src_mp4> <workdir>"""
import os, sys, json, subprocess
import numpy as np
import cv2
from PIL import Image, ImageDraw

FINAL, SRC, WORK = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(WORK, exist_ok=True)

def frame_at(path, t, w=270, h=480):
    cap = cv2.VideoCapture(path)
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(t * 30))
    ok, fr = cap.read()
    cap.release()
    if not ok:
        return None
    return Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)).resize((w, h))

# scene-anchor times in the EDIT vs the matched source times (edit maps src
# via each scene's src_start/rate; sample 8 anchors across the reel)
pairs = [(0.50, 0.35), (3.60, 2.90), (6.60, 6.90), (9.80, 9.10),
         (12.60, 12.00), (15.20, 13.90), (18.20, 17.60), (21.60, 20.60),
         (24.40, 22.40), (26.60, 24.60)]
TW, TH = 270, 480
cols = len(pairs)
sheet = Image.new("RGB", (TW * 2 * cols + 10 * (cols + 1), TH + 46), (12, 12, 14))
d = ImageDraw.Draw(sheet)
for i, (te, ts) in enumerate(pairs):
    x0 = 10 + i * (TW * 2 + 10)
    a = frame_at(FINAL, te, TW, TH)
    b = frame_at(SRC, ts, TW, TH)
    if a: sheet.paste(a, (x0, 40))
    if b: sheet.paste(b, (x0 + TW, 40))
    d.text((x0, 8), f"EDIT t={te}", fill=(216, 243, 74))
    d.text((x0 + TW, 8), f"SRC t={ts}", fill=(180, 182, 188))
    d.rectangle([x0, 40, x0 + TW * 2 - 1, 40 + TH - 1], outline=(60, 62, 66), width=1)
sheet.save(f"{WORK}/lf6_replica_sheet_v26b.jpg", quality=88)
print("sheet:", f"{WORK}/lf6_replica_sheet_v26b.jpg")
rc = subprocess.run([sys.executable,
                     "/home/z/my-project/download/edit-master-skill/scripts/critic_v22x3.py",
                     f"{WORK}/lf6_replica_sheet_v26b.jpg",
                     f"{WORK}/lf6_replica_x3_v26b.json"],
                    capture_output=True, text=True, timeout=900)
print(rc.stdout[-400:], rc.stderr[-200:] if rc.stderr else "")
try:
    j = json.load(open(f"{WORK}/lf6_replica_x3_v26b.json"))
    print("LF6 critic x3:", json.dumps(j.get("aggregate", j))[:300])
except Exception as e:
    print("critic parse:", e)
