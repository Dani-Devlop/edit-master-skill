# (workspace-bound: absolute paths under /home/z/my-project/scripts/p45 — used for the v45 evidence chain; see components/p45-render/README.md)
#!/usr/bin/env python3
# PHASE 45-R3 — face bbox measurement on the v43/v45 source (source_clean.mp4)
# cv2 Haar frontal-face + wall-diff hair-top refine. Output: measured_face.json
# (per window: head_top, chin, cx, face_x0, face_x1 ranges). PIL/cv2 decode =
# measurement/crop tooling only — never a render engine (ENGINE LOCK).
import json, os, sys
import cv2
import numpy as np

SRC = "/home/z/my-project/scripts/p44/r44/public/media/source_clean.mp4"
OUT = "/home/z/my-project/scripts/p45/measured_face.json"
FPS = 30.0

# master-time windows -> source-time (master = src + 2.2s during a-roll)
WINDOWS = {
    "w1_caption":  (2.2, 8.6),
    "w2_caption":  (21.7, 25.0),
    "w3_tape_caption": (39.2, 43.63),
    "w_coldopen":  (1.28, 3.43),   # shown in cold open (own framing)
    "w_e3_hold":   (10.8, 12.8),   # zoom-through hold (card crop anchor)
    "w_e5_cards":  (22.8, 30.4),   # pill cards wall-space measurement
    "w_listicle1": (12.8, 19.5),   # E4 mini-card crop anchor (WHAT CHANGED)
    "w_listicle2": (30.4, 37.0),   # E4 mini-card crop anchor (WHO IT'S FOR)
}

cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

def wall_ref(img):
    # static beige wall sampled from top corners
    h, w = img.shape[:2]
    pads = np.concatenate([
        img[10:140, 8:120].reshape(-1, 3),
        img[10:140, w-120:w-8].reshape(-1, 3),
    ])
    return np.median(pads, axis=0)

def hair_top(img_gray, img, x0, x1, ysearch_lo, ysearch_hi, wall):
    # topmost row in the face strip where pixels differ from the wall (hair/head)
    strip = img[ysearch_lo:ysearch_hi, max(0, x0):min(img.shape[1], x1)].astype(np.int16)
    diff = np.abs(strip - wall.astype(np.int16)).sum(axis=2)  # H x Wpix
    rowhits = (diff > 90).mean(axis=1)  # fraction of row that differs
    for i, v in enumerate(rowhits):
        if v > 0.30:
            return ysearch_lo + i
    return ysearch_lo

def measure_frame(cap, t, wall):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
    ok, img = cap.read()
    if not ok:
        return None
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = cascade.detectMultiScale(gray, scaleFactor=1.08, minNeighbors=6,
                                     minSize=(140, 140), maxSize=(460, 460))
    if len(faces) == 0:
        return None
    # largest face
    x, y, w, h = max(faces, key=lambda f: f[2] * f[3])
    ht = hair_top(gray, img, x, x + w, max(0, y - int(0.62 * h)), y + int(0.25 * h), wall)
    chin = y + h + int(0.10 * h)
    return {"x": int(x), "y": int(y), "w": int(w), "h": int(h),
            "head_top": int(ht), "chin": int(chin), "cx": int(x + w / 2),
            "x0": int(x), "x1": int(x + w), "eye_y": int(y + int(0.42 * h))}

def measure_window(cap, name, t0, t1, step=0.20):
    wall = None
    rows = []
    t = t0
    while t <= t1:
        # wall reference from a frame in this window (static camera)
        if wall is None:
            cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
            ok, img = cap.read()
            if ok:
                wall = wall_ref(img)
        r = measure_frame(cap, t, wall)
        if r:
            r["t_src"] = round(t, 3)
            rows.append(r)
        t += step
    if not rows:
        return None
    agg = {
        "n": len(rows),
        "head_top_min": int(np.percentile([r["head_top"] for r in rows], 8)),
        "head_top_max": int(np.percentile([r["head_top"] for r in rows], 92)),
        "chin_max": int(np.percentile([r["chin"] for r in rows], 92)),
        "chin_min": int(np.percentile([r["chin"] for r in rows], 8)),
        "face_y0_min": int(np.percentile([r["y"] for r in rows], 8)),
        "face_y1_max": int(np.percentile([r["y"] + r["h"] for r in rows], 92)),
        "cx_median": int(np.median([r["cx"] for r in rows])),
        "cx_min": int(np.percentile([r["cx"] for r in rows], 8)),
        "cx_max": int(np.percentile([r["cx"] for r in rows], 92)),
        "x0_min": int(np.percentile([r["x0"] for r in rows], 8)),
        "x1_max": int(np.percentile([r["x1"] for r in rows], 92)),
        "face_w_median": int(np.median([r["w"] for r in rows])),
        "face_h_median": int(np.median([r["h"] for r in rows])),
        "eye_y_median": int(np.median([r["eye_y"] for r in rows])),
        "samples": rows[::max(1, len(rows)//6)],
    }
    return agg

def main():
    cap = cv2.VideoCapture(SRC)
    out = {"source": SRC, "fps": FPS, "windows": {}}
    for name, (t0, t1) in WINDOWS.items():
        agg = measure_window(cap, name, t0, t1)
        if agg is None:
            print(f"WARN: no face in window {name}", file=sys.stderr)
            continue
        out["windows"][name] = agg
        print(f"{name}: head_top {agg['head_top_min']}-{agg['head_top_max']} chin_max {agg['chin_max']} "
              f"cx {agg['cx_median']} x0/x1 {agg['x0_min']}/{agg['x1_max']} n={agg['n']}")
    cap.release()
    with open(OUT, "w") as f:
        json.dump(out, f, indent=1)
    print("wrote", OUT)

if __name__ == "__main__":
    main()
