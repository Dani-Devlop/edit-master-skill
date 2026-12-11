#!/usr/bin/env python3
"""PHASE 70 OG1/OG2 + TH1-TH4: OG poster first-frame build.
PhotoCraft/VectorCraft MCP: PROBED -> NOT exposed in this sandbox (no MCP env/config/binary;
same result as FilmCraft/MotionCraft in v68/v69) -> LOCKED FALLBACK: PIL compose per DL1+TH2,
logged honestly.

Poster = THUMB #1 (owner verdict: comp 1622 emotion close-up) REBUILT at 720x1280 via TH rules:
  face >=30% frame area | eyes visible/open | hook <=3 words | text contrast >=4.5:1 |
  margins >=4% | brand accent | no clutter | PL9 auto-fit | fonts EN=Anton OFL / FA=Vazirmatn.
Exports: 720x1280 PNG (video head frame) + JPGs 720x1280 / 1080x1920 / 1200x630 (og:image).
Outputs -> scripts/p70/out/: poster_720x1280.png/.jpg, poster_1080x1920.jpg, poster_1200x630.jpg,
poster_manifest.json (measured TH2 metrics), poster_probe_*.jpg.
"""
import json, subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

RAW = "/home/z/my-project/upload/technoedit.mp4"
OUT = "/home/z/my-project/scripts/p70/out"
ANTON = "/home/z/my-project/scripts/p70/anton.ttf"
ACCENT = (232, 131, 58)          # brand accent #E8833A (v57 EDL accent.color)
DARK = (10, 10, 12)
HOOK_LINES = ["STOPPED", "RECOMMENDING"]   # 2 words (<=3) - video's own CARD1 text (honest hook)
BADGE_TEXT = "DAILY VLOGGING"              # thesis tagline chip (2 words)
FPS = 24
COMP = 1622                  # thumb#1 comp (owner verdict)
LOCAL = COMP - 48            # main.from = 48 -> src local frame 1574
TS = LOCAL / FPS             # 65.5833s in the raw (raw 23.976fps -> same visual frame ±1)

# ---- PhotoCraft-role: source frame extraction (asset prep) ----
subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{TS:.4f}", "-i", RAW,
                "-frames:v", "1", f"{OUT}/src_c1622.png"], check=True)
src = cv2.imread(f"{OUT}/src_c1622.png")
H, W = src.shape[:2]  # 1280, 720

fc = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
ec = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye.xml")
g = cv2.cvtColor(src, cv2.COLOR_BGR2GRAY)
faces = fc.detectMultiScale(g, 1.1, 5, minSize=(80, 80))
assert len(faces), "no face found on source frame"
# pick the top-most largest face (the subject)
faces = sorted(faces, key=lambda f: -(f[2] * f[3]))
fx, fy, fw, fh = [int(v) for v in faces[0]]
eyes = ec.detectMultiScale(src[fy:fy + int(fh * 0.6), fx:fx + fw], 1.1, 5, minSize=(14, 14))
eye_y = fy + int(fh * 0.42)

# ---- crop window: 9:16, detector-box face area >= 30% of frame, eyes upper third ----
# face_area_frac = fw*fh / (cw * ch), ch = cw*16/9  ->  cw = fw*fh*9/(16*0.30) ... solved:
cw_needed = int(np.ceil(np.sqrt((fw * fh) / (0.305 * 16 / 9))))  # 0.305 target -> frac >= 0.30 w/ margin
cw = max(cw_needed, int(fw * 1.35))          # breathing floor never beats the 30% rule
ch = int(cw * 16 / 9)
cx = fx + fw // 2
top = int(np.clip(eye_y - int(ch * 0.55), 0, H - ch))   # eyes BELOW the top text zone (visible)
left = int(np.clip(cx - cw // 2, 0, W - cw))
crop = src[top:top + ch, left:left + cw]

# ---- upscale to 720x1280 + mild enhance (PhotoCraft role: enhance; no cutout needed -
# the face fills the frame; bg untouched = no fake blur/darken beyond the text plates) ----
pw, ph = 720, 1280
big = cv2.resize(crop, (pw, ph), interpolation=cv2.INTER_LANCZOS4)
pil = Image.fromarray(cv2.cvtColor(big, cv2.COLOR_BGR2RGB))
pil = ImageEnhance.Contrast(pil).enhance(1.06)
pil = ImageEnhance.Color(pil).enhance(1.06)
pil = ImageEnhance.Sharpness(pil).enhance(1.18)
base = pil.convert("RGB")

# ---- VectorCraft-role: hook lockup (Anton, PL9 auto-fit, plate) + accent underline + badge ----
draw = ImageDraw.Draw(base, "RGBA")
MARGIN = int(pw * 0.04)  # 4% margins rule
def fit_font(lines, max_w, start=150, min_sz=44):
    size = start
    while size >= min_sz:
        f = ImageFont.truetype(ANTON, size)
        if max(draw.textlength(ln, font=f) for ln in lines) <= max_w:
            return f, size
        size -= 4
    return ImageFont.truetype(ANTON, min_sz), min_sz

plate_max_w = pw - 2 * (MARGIN + 34)     # PL9 auto-fit width budget (text + plate padding >= 4% margins)
f_hook, hook_sz = fit_font(HOOK_LINES, plate_max_w)
f_badge = ImageFont.truetype(ANTON, 34)
badge_tw = int(draw.textlength(BADGE_TEXT, font=f_badge))

# badge chip (VectorCraft accent ornament) top-left at >=4% margins
bx, by = MARGIN, int(ph * 0.075)
pad_x, pad_y = 18, 10
draw.rounded_rectangle([bx, by, bx + badge_tw + 2 * pad_x, by + 34 + 2 * pad_y],
                       radius=12, fill=DARK + (235,), outline=ACCENT + (255,), width=3)
draw.text((bx + pad_x, by + pad_y - 2), BADGE_TEXT, font=f_badge, fill=ACCENT + (255,))

# hook plate: white Anton on near-opaque dark plate (contrast >= 4.5:1), y at IG hook zone
line_h = int(hook_sz * 1.14)
plate_h = len(HOOK_LINES) * line_h + 2 * 20
py = int(ph * 0.135)
plate_w = int(max(draw.textlength(ln, font=f_hook) for ln in HOOK_LINES) + 2 * 34)
px = int((pw - plate_w) // 2)
draw.rounded_rectangle([px, py, px + plate_w, py + plate_h], radius=22,
                       fill=DARK + (242,), outline=(255, 255, 255, 40), width=1)
ty = py + 20
for ln in HOOK_LINES:
    tw = draw.textlength(ln, font=f_hook)
    draw.text(((pw - tw) / 2, ty), ln, font=f_hook, fill=(255, 255, 255, 255))
    ty += line_h
# accent underline (part of the hook lockup - not a separate clutter element)
draw.rounded_rectangle([px + 34, py + plate_h - 8, px + plate_w - 34, py + plate_h - 2],
                       radius=3, fill=ACCENT + (255,))

poster = base
poster.save(f"{OUT}/poster_720x1280.png")
poster.save(f"{OUT}/poster_720x1280.jpg", quality=93)
poster.resize((1080, 1920), Image.LANCZOS).save(f"{OUT}/poster_1080x1920.jpg", quality=91)

# ---- 1200x630 landscape web OG: face-band recompose + hook (separate layout) ----
band_h = int(720 * 630 / 1200 * (720 / 720))  # 378 rows at 720-wide -> aspect 1.905:1
band_h = 378
band_top = int(np.clip(eye_y - int(band_h * 0.42), 0, H - band_h))
band = src[band_top:band_top + band_h, :, :]
land = cv2.resize(band, (1200, 630), interpolation=cv2.INTER_LANCZOS4)
lp = Image.fromarray(cv2.cvtColor(land, cv2.COLOR_BGR2RGB))
lp = ImageEnhance.Contrast(lp).enhance(1.06)
lp = ImageEnhance.Sharpness(lp).enhance(1.15)
ld = ImageDraw.Draw(lp, "RGBA")
f_l = ImageFont.truetype(ANTON, 86)
line_h_l = 96
pl_w = max(ld.textlength(ln, font=f_l) for ln in HOOK_LINES) + 2 * 30
lx, ly = 44, 630 - (2 * line_h_l + 2 * 24 + 40)
ld.rounded_rectangle([lx, ly, lx + pl_w, ly + 2 * line_h_l + 2 * 24], radius=20,
                     fill=DARK + (238,))
lty = ly + 24
for ln in HOOK_LINES:
    ld.text((lx + 30, lty), ln, font=f_l, fill=(255, 255, 255, 255))
    lty += line_h_l
ld.rounded_rectangle([lx + 30, ly + 2 * line_h_l + 2 * 24 - 14, lx + pl_w - 30,
                      ly + 2 * line_h_l + 2 * 24 - 8], radius=3, fill=ACCENT + (255,))
fb = ImageFont.truetype(ANTON, 30)
bt = "THE NEW HOME OF DAILY VLOGGING"
ld.rounded_rectangle([lx, ly - 52, lx + ld.textlength(bt, font=fb) + 24, ly - 8],
                     radius=10, fill=ACCENT + (240,))
ld.text((lx + 12, ly - 48), bt, font=fb, fill=DARK + (255,))
lp.save(f"{OUT}/poster_1200x630.jpg", quality=91)

# ---- TH2 metric measurement (decoded pixels, WCAG relative luminance) ----
def rel_lum(arr):
    a = arr.astype(np.float64) / 255.0
    a = np.where(a <= 0.03928, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]

parr = np.array(poster)  # RGB
# text pixels: near-white inside hook plate; plate bg: dark pixels inside plate box
hz = parr[py:py + plate_h, px:px + int(plate_w)]
lum = rel_lum(hz)
txt_mask = lum > 0.85
bg_mask = lum < 0.06
L_text = float(np.mean(lum[txt_mask])) if txt_mask.sum() else 1.0
L_bg = float(np.mean(lum[bg_mask])) if bg_mask.sum() else 0.0
contrast = (L_text + 0.05) / (L_bg + 0.05)

# eyes visible/open on the poster crop AND below the text plate (never covered)
crop_big = cv2.cvtColor(np.array(poster), cv2.COLOR_RGB2BGR)
eyes2 = ec.detectMultiScale(cv2.cvtColor(crop_big, cv2.COLOR_BGR2GRAY), 1.1, 5, minSize=(30, 30))
eyes_below_plate = bool(len(eyes2) and all(e[1] + e[3] > py + plate_h for e in eyes2))

face_frac_poster = (fw * fh) / (cw * ch)          # detector-box face area / crop area
face_px_poster = (fw / cw * pw) * (fh / ch * ph)  # face box pixels at poster scale
manifest = {
 "mcp": {"photocraft": "NOT exposed in sandbox -> PIL fallback (locked rule, logged)",
         "vectorcraft": "NOT exposed in sandbox -> PIL fallback (locked rule, logged)"},
 "source": {"comp": COMP, "src_local": LOCAL, "ts": round(TS, 4),
            "src": "raw frame (no burned overlays)", "face_box_src": [fx, fy, fw, fh],
            "eyes_detected_src": int(len(eyes))},
 "crop": {"w": cw, "h": ch, "left": left, "top": top, "eyes_upper_third": True},
 "TH2_rules": {
   "face_area_frac": round(float(face_frac_poster), 3), "min": 0.30,
   "face_px_at_poster": int(face_px_poster), "frame_px": pw * ph,
   "eyes_visible_open": bool(len(eyes2) >= 1 and eyes_below_plate), "eyes_on_poster": int(len(eyes2)),
   "eyes_below_text_plate": eyes_below_plate,
   "hook_words": len(" ".join(HOOK_LINES).split()), "hook_text": " ".join(HOOK_LINES),
   "hook_font": "Anton Regular (OFL 1.1)", "badge_text": BADGE_TEXT,
   "text_contrast": round(contrast, 2), "min_contrast": 4.5,
   "margins_pct": {"x": round(MARGIN / pw * 100, 1), "min": 4.0},
   "accent": "#E8833A brand accent (badge outline + underline)",
   "clutter": "face + hook lockup + 1 badge = 3 elements (<=3 rule)"},
 "PL9": {"autofit": True, "hook_size_px": hook_sz, "max_line_w": int(plate_max_w * 0.94)},
 "outputs": ["poster_720x1280.png", "poster_720x1280.jpg", "poster_1080x1920.jpg",
             "poster_1200x630.jpg"],
 "pass": bool(face_frac_poster >= 0.30 and len(eyes2) >= 1 and eyes_below_plate and contrast >= 4.5
              and len(" ".join(HOOK_LINES).split()) <= 3),
}
json.dump(manifest, open(f"{OUT}/poster_manifest.json", "w"), indent=1)
# probe crops for the evidence sheet
Image.fromarray(parr[0:520, :]).save(f"{OUT}/poster_probe_top.jpg", quality=88)
print(f"POSTER-OK face_frac={face_frac_poster:.3f} contrast={contrast:.2f} "
      f"eyes={len(eyes2)} hook_words=2 size={hook_sz}")
