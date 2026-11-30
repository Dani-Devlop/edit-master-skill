# (workspace-bound: absolute paths under /home/z/my-project/scripts/p45 — used for the v45 evidence chain; see components/p45-render/README.md)
#!/usr/bin/env python3
# PHASE 45-R3 evidence builder: guard pairs [v44|v45], per-fix before/after crops,
# safe-zone overlay proof (3 frames, per-platform variants), contact sheet, sharpness axis.
# cv2/PIL decode + annotation = evidence tooling ONLY (never a render engine).
import json, subprocess, os
import numpy as np
import cv2
from PIL import Image, ImageDraw

P45 = "/home/z/my-project/scripts/p45"
DL = "/home/z/my-project/download"
EV = f"{DL}/v45_evidence"
V44 = f"{DL}/v44_volt_facesafe_master.mp4"
V45 = f"{DL}/v45_volt_platformsafe_master.mp4"
os.makedirs(EV, exist_ok=True)

W, H = 720, 1280

def frame(path, fidx):
    cap = cv2.VideoCapture(path)
    cap.set(cv2.CAP_PROP_POS_FRAMES, fidx)
    ok, img = cap.read()
    cap.release()
    return cv2.cvtColor(img, cv2.COLOR_BGR2RGB) if ok else None

def jcrop(img, box):
    x0, y0, x1, y1 = box
    return img[max(0,y0):min(H,y1), max(0,x0):min(W,x1)]

def label(im, txt):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, im.width, 16], fill=(15,15,15))
    d.text((4, 2), txt, fill=(255,255,100))
    return im

def pair_sheet(before, after, lab_b, lab_a, out, cellw=320):
    b = Image.fromarray(before); a = Image.fromarray(after)
    ch = int(cellw*b.height/b.width)
    b = b.resize((cellw, ch)); a = a.resize((cellw, ch))
    sheet = Image.new("RGB", (cellw*2+4, ch+16), (12,12,12))
    sheet.paste(label(b.copy(), lab_b), (0, 16))
    sheet.paste(label(a.copy(), lab_a), (cellw+4, 16))
    sheet.save(out, quality=88)
    print("wrote", out)

# ---------- 1. GUARD PAIRS [v44 | v45] at 11 matched timestamps ----------
stamps = [(40,"1.3s hook"), (120,"4.0s caption"), (300,"10.0s E2 card"), (440,"14.7s E3 hold"),
          (520,"17.3s list1"), (620,"20.7s list1+tape"), (700,"23.3s caption"), (830,"27.7s E5 pills"),
          (1020,"34.0s list2"), (1280,"42.7s w3 tape"), (1340,"44.7s outro")]
cellw, ch = 236, 420
cols = 2  # each pair = 2 cells side by side, 11 rows -> sheet 11*2 cols? build rows of pairs
rows = len(stamps)
sheet = Image.new("RGB", (cellw*2+8, rows*(ch+14)), (12,12,12))
d = ImageDraw.Draw(sheet)
for i, (f, lab) in enumerate(stamps):
    b = frame(V44, f); a = frame(V45, f)
    y = i*(ch+14)
    d.text((4, y+1), f"f{f} {lab}  [LEFT v44 | RIGHT v45]", fill=(120,255,120))
    if b is not None:
        sheet.paste(Image.fromarray(b).resize((cellw, ch)), (0, y+14))
    if a is not None:
        sheet.paste(Image.fromarray(a).resize((cellw, ch)), (cellw+8, y+14))
sheet.save(f"{EV}/v45_guard_pairs.jpg", quality=86)
print("wrote guard pairs", sheet.size)

# ---------- 2. per-fix before/after crops ----------
fixes = [
    ("fix1_hook_band", 40, (0, 0, 720, 340), "hook was at y<14% (too high); now locked to band 14-22%"),
    ("fix2_e3_card_face", 440, (60, 130, 660, 860), "0:14 half-face crop -> face-centered card >=55%W, full head+shoulders"),
    ("fix3_caption_band", 120, (0, 600, 720, 940), "dim word-carousel in UI minefield -> one-line <=6 words above 65% line"),
    ("fix4_e5_pills_sharp", 830, (0, 60, 720, 700), "blurred footage+cards over face -> SHARP footage, pills in wall space"),
    ("fix5_w3_tape", 1280, (0, 540, 720, 900), "tape/carousel zone -> punched chin + tape below chin inside safe column"),
    ("fix6_l4_contrast", 520, (40, 280, 680, 620), "volt glyphs on white -> BLACK text on volt tape"),
    ("fix7_list_void_16s", 520, (0, 90, 720, 1280), "0:16 void -> header strip + centered rows + mini-card + halftone fill"),
    ("fix8_list_void_34s", 1020, (0, 90, 720, 1280), "0:34 void -> same fill pattern"),
]
for name, f, box, note in fixes:
    b = frame(V44, f); a = frame(V45, f)
    if b is None or a is None: continue
    pair_sheet(jcrop(b, box), jcrop(a, box), f"v44 f{f}", f"v45 f{f} — {note}",
               f"{EV}/{name}.jpg", cellw=340)

# ---------- 3. safe-zone overlay proof (IG, 3 frames) + platform compare ----------
L = json.load(open(f"{P45}/repo/layouts/volt_layout.json"))

def overlay(img_bgr, target, txt):
    p = L["platforms"][target]
    img = img_bgr.copy()  # frame() already returns RGB; no re-swap
    st = int(p["top_keepout"]*H); sb = int(p["bottom_keepout"]*H)
    sl = int(p["safe_x"][0]*W); sr = int(p["safe_x"][1]*W)
    ht0, ht1 = [int(v*H) for v in p["hook_band"]]
    ct0, ct1 = [int(v*H) for v in p["caption_band"]]
    # keep-outs red translucent
    ov = img.copy()
    ov[0:st, :] = (255, 80, 80); ov[sb:H, :] = (255, 80, 80)
    img = cv2.addWeighted(ov, 0.25, img, 0.75, 0)
    import PIL.ImageDraw as ID, PIL.Image as I
    im = I.fromarray(img); d = ID.Draw(im)
    d.rectangle([sl, st, sr, sb], outline=(60, 220, 90), width=3)          # safe column
    d.rectangle([80, ht0, 640, ht1], outline=(80, 160, 255), width=2)     # hook band
    d.rectangle([80, ct0, 640, ct1], outline=(255, 170, 40), width=2)     # caption band
    d.text((6, st+3), f"{target.upper()} keep-out/safe", fill=(255, 255, 255))
    d.text((6, sb+3), f"{target.upper()} bottom keep-out {100-p['bottom_keepout']*100:.0f}%", fill=(255, 255, 255))
    d.text((90, ht0+2), "hook band", fill=(80, 160, 255))
    d.text((90, ct0+2), "caption band", fill=(255, 170, 40))
    d.text((6, 2), txt, fill=(255, 255, 100))
    return np.array(im)

proof_frames = [(40, "hook"), (620, "listicle+minicard"), (1280, "w3 tape/caption")]
# IG three-frame proof stacked
cells = []
for f, lab in proof_frames:
    img = frame(V45, f)
    cells.append(overlay(img, "ig", f"v45 IG f{f} {lab} — safe-zone proof"))
cw = 300; chh = int(cw*H/W)
sheet = Image.new("RGB", (cw*3+8, chh+16), (12,12,12))
for i, c in enumerate(cells):
    sheet.paste(Image.fromarray(c).resize((cw, chh)), (i*(cw+4), 16))
sheet.save(f"{EV}/v45_safezone_proof_ig_3frames.jpg", quality=88)
print("wrote IG 3-frame safe-zone proof")

# platform compare: same frame (f620) under ig / shorts / tiktok presets
row = []
for target in ["ig", "shorts", "tiktok"]:
    img = frame(V45, 620)
    row.append(overlay(img, target, f"v45 f620 {target} preset"))
sheet = Image.new("RGB", (cw*3+8, chh+16), (12,12,12))
for i, c in enumerate(row):
    sheet.paste(Image.fromarray(c).resize((cw, chh)), (i*(cw+4), 16))
sheet.save(f"{EV}/v45_safezone_platforms_compare.jpg", quality=88)
print("wrote platform compare proof")

# ---------- 4. contact sheet 1 frame/scene ----------
scenes = [(40,"E1 hook"), (120,"caption"), (300,"E2 card"), (440,"E3 card"), (620,"E4 list1"),
          (830,"E5 pills"), (1100,"E4 list2"), (1280,"w3 tape"), (1340,"outro")]
cw2, ch2 = 236, 420
sheet = Image.new("RGB", (cw2*5+16, ch2*2+32), (12,12,12))
d = ImageDraw.Draw(sheet)
for i, (f, lab) in enumerate(scenes):
    img = frame(V45, f)
    x = (i%5)*(cw2+4); y = (i//5)*(ch2+16)
    d.text((x+4, y+2), f"f{f} {lab}", fill=(255,255,100))
    sheet.paste(Image.fromarray(img).resize((cw2, ch2)), (x, y+14))
sheet.save(f"{EV}/v45_contact_sheet.jpg", quality=86)
print("wrote contact sheet")

# ---------- 5. sharpness axis (E5 footage): Laplacian variance v44 vs v45 ----------
def lap_var(path, fidx, box):
    img = frame(path, fidx)
    g = cv2.cvtColor(img[box[1]:box[3], box[0]:box[2]], cv2.COLOR_RGB2GRAY)
    return cv2.Laplacian(g, cv2.CV_64F).var()
v44s = lap_var(V44, 830, (40, 700, 680, 1100))
v45s = lap_var(V45, 830, (40, 700, 680, 1100))
json.dump({"e5_sharpness_lapvar": {"v44": round(v44s,1), "v45": round(v45s,1),
           "note": "footage region below face; v44 blurred backdrop, v45 sharp"}},
          open(f"{EV}/sharpness_axis.json", "w"), indent=1)
print(f"sharpness v44={v44s:.1f} v45={v45s:.1f}")
print("EVIDENCE DONE")
