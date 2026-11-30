#!/usr/bin/env python3
# PHASE 46 evidence builder: guard pairs [v45|v46] (2 scenes x 2 + 3 controls),
# BF before/after crops (full frame + fill-zone zoom), safe-zone overlay proof
# (3 frames per scene: grid + element bboxes + cutout zone + fill band), contact sheet.
# cv2/PIL decode + annotation = evidence tooling ONLY (never a render engine).
import json, os, shutil
import numpy as np
import cv2
from PIL import Image, ImageDraw

P46 = "/home/z/my-project/scripts/p46"
DL = "/home/z/my-project/download"
EV = f"{DL}/v46_evidence"
V45 = f"{DL}/v45_volt_platformsafe_master.mp4"
V46 = f"{DL}/v46_volt_bottomfill_master.mp4"
os.makedirs(EV, exist_ok=True)

W, H = 720, 1280
G = json.load(open(f"{P46}/r46/src/volt_geometry.json"))["targets"]["ig"]

def frame(path, fidx):
    cap = cv2.VideoCapture(path)
    cap.set(cv2.CAP_PROP_POS_FRAMES, fidx)
    ok, img = cap.read()
    cap.release()
    return cv2.cvtColor(img, cv2.COLOR_BGR2RGB) if ok else None

def label(im, txt):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, im.width, 16], fill=(15, 15, 15))
    d.text((4, 2), txt, fill=(255, 255, 100))
    return im

def jcrop(img, box):
    x0, y0, x1, y1 = box
    return img[max(0, y0):min(H, y1), max(0, x0):min(W, x1)]

def pair_sheet(before, after, lab_b, lab_a, out, cellw=340):
    b = Image.fromarray(before); a = Image.fromarray(after)
    ch = int(cellw * b.height / b.width)
    b = b.resize((cellw, ch)); a = a.resize((cellw, ch))
    sheet = Image.new("RGB", (cellw * 2 + 4, ch + 16), (12, 12, 12))
    sheet.paste(label(b.copy(), lab_b), (0, 16))
    sheet.paste(label(a.copy(), lab_a), (cellw + 4, 16))
    sheet.save(out, quality=88)
    print("wrote", out)

# ---------- 1. GUARD PAIRS [v45 | v46] — 2 patched scenes x 2 stamps + 3 control stamps ----------
stamps = [(520, "17.3s list1 BF"), (620, "20.7s list1+tape"), (1020, "34.0s list2 BF"),
          (1100, "36.7s list2 late"), (120, "4.0s caption CTRL"), (830, "27.7s E5 pills CTRL"),
          (1340, "44.7s outro CTRL")]
cellw, ch = 236, 420
rows = len(stamps)
sheet = Image.new("RGB", (cellw * 2 + 8, rows * (ch + 14)), (12, 12, 12))
d = ImageDraw.Draw(sheet)
for i, (f, lab) in enumerate(stamps):
    b = frame(V45, f); a = frame(V46, f)
    y = i * (ch + 14)
    d.text((4, y + 1), f"f{f} {lab}  [LEFT v45 | RIGHT v46]", fill=(120, 255, 120))
    if b is not None:
        sheet.paste(Image.fromarray(b).resize((cellw, ch)), (0, y + 14))
    if a is not None:
        sheet.paste(Image.fromarray(a).resize((cellw, ch)), (cellw + 8, y + 14))
sheet.save(f"{EV}/v46_guard_pairs.jpg", quality=86)
print("wrote guard pairs", sheet.size)

# ---------- 2. BF before/after: full frame + fill-zone zoom, per scene ----------
for name, f in (("bf_list1_before_after", 520), ("bf_list2_before_after", 1020)):
    b = frame(V45, f); a = frame(V46, f)
    pair_sheet(jcrop(b, (0, 90, 720, 1280)), jcrop(a, (0, 90, 720, 1280)),
               f"v45 f{f}", f"v46 f{f} — BF2 live cutout + volt chip + void<=10%", f"{EV}/{name}.jpg", cellw=300)
    pair_sheet(jcrop(b, (60, 560, 680, 1180)), jcrop(a, (60, 560, 680, 1180)),
               f"v45 f{f} fill zone", f"v46 f{f} fill zone (mini-card left / cutout bottom-right)",
               f"{name if name.startswith('/') else ''}{EV}/{name}_zoom.jpg".replace("//", "/"), cellw=380)

# ---------- 3. safe-zone overlay proof: 3 frames per scene ----------
def overlay(img_bgr, txt, fidx):
    scene = "list1" if fidx <= 651 else "list2"
    e = G["e4_listicle1"] if scene == "list1" else G["e4_listicle2"]
    img = img_bgr.copy()
    import PIL.ImageDraw as ID, PIL.Image as I
    # fill band (BF, authorized) tinted volt-transparent; keep-outs tinted red
    ov = img.copy()
    ov[0:179, :] = (255, 80, 80)
    ov[int(0.895 * H):H, :] = (255, 80, 80)
    ov[int(0.65 * H):int(0.895 * H), :] = (216, 243, 74)
    img = cv2.addWeighted(ov, 0.16, img, 0.84, 0)
    im = I.fromarray(img); dr = ID.Draw(im)
    dr.rectangle([43, 179, 677, 832], outline=(60, 220, 90), width=3)               # safe column
    dr.rectangle([43, int(0.65*H), 677, int(0.895*H)], outline=(160, 120, 255), width=2)  # BF fill band
    c = e["cutout"]
    dr.rectangle([c["zone"]["x"][0], c["zone"]["y"][0], c["zone"]["x"][1], c["zone"]["y"][1]],
                 outline=(255, 170, 40), width=2)                                   # cutout zone
    dr.rectangle([c["x"], c["y"], c["x"]+c["w"], c["y"]+c["h"]], outline=(255, 90, 90), width=2)  # cutout bbox
    lt = e["label_tape"]
    dr.rectangle([lt["x"], lt["y"], lt["x"]+lt["w"], lt["y"]+lt["h"]], outline=(255, 170, 40), width=2)
    m = e["mini_card"]
    dr.rectangle([m["x"], m["y"], m["x"]+m["w"], m["y"]+m["h"]], outline=(80, 160, 255), width=2)
    dr.text((6, 2), txt, fill=(255, 255, 100))
    return np.array(im)

proof = [(480, "list1 entrance"), (560, "list1 rows+cutout"), (640, "list1 tape+hold"),
         (1000, "list2 entrance"), (1080, "list2 rows+cutout"), (1160, "list2 late")]
cw = 300; chh = int(cw * H / W)
sheet = Image.new("RGB", (cw * 3 + 8, chh * 2 + 36), (12, 12, 12))
dd = ImageDraw.Draw(sheet)
for i, (f, lab) in enumerate(proof):
    img = overlay(frame(V46, f), f"v46 IG f{f} {lab} — safe-zone + BF proof", f)
    x = (i % 3) * (cw + 4); y = (i // 3) * (chh + 18)
    dd.text((x + 4, y + 2), f"f{f} {lab}", fill=(120, 255, 120))
    sheet.paste(Image.fromarray(img).resize((cw, chh)), (x, y + 14))
sheet.save(f"{EV}/v46_safezone_proof.jpg", quality=88)
print("wrote safezone proof (2 scenes x 3 frames)")

# ---------- 4. contact sheet ----------
scenes = [(40, "E1 hook"), (120, "caption"), (300, "E2 card"), (440, "E3 card"), (620, "E4 list1+BF"),
          (830, "E5 pills"), (1100, "E4 list2+BF"), (1280, "w3 tape"), (1340, "outro")]
cw2, ch2 = 236, 420
sheet = Image.new("RGB", (cw2 * 5 + 16, ch2 * 2 + 32), (12, 12, 12))
d = ImageDraw.Draw(sheet)
for i, (f, lab) in enumerate(scenes):
    img = frame(V46, f)
    x = (i % 5) * (cw2 + 4); y = (i // 5) * (ch2 + 16)
    d.text((x + 4, y + 2), f"f{f} {lab}", fill=(255, 255, 100))
    sheet.paste(Image.fromarray(img).resize((cw2, ch2)), (x, y + 14))
sheet.save(f"{EV}/v46_contact_sheet.jpg", quality=86)
print("wrote contact sheet")

# ---------- 5. audit trail: assert + splice + seq compare + cutout meta ----------
for src, dst in ((f"{P46}/out/layout_assert_ig.json", f"{EV}/layout_assert_ig.json"),
                 (f"{P46}/splice_report.json", f"{EV}/splice_report.json"),
                 (f"{P46}/seq_compare.json", f"{EV}/seq_compare.json"),
                 (f"{P46}/cutout_meta.json", f"{EV}/cutout_meta.json")):
    shutil.copy(src, dst)
    print("copied", os.path.basename(dst))
print("EVIDENCE DONE")
