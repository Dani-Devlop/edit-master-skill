#!/usr/bin/env python3
# PHASE 46 — LAYOUT ASSERT v46 (BF4 extension) + face audit.
# Base: PHASE 45-R3 assert (all 13 checks preserved). New BF checks:
#   BF-band      — bottom band y65-89.5% contains fill pixels EVERY frame of both listicles
#   BF-zone      — cutout bbox (+max-scale growth from bottom-right anchor) inside the
#                  cutout zone x14.5-85.5% / y62-89.5%, head never above y62%
#   BF-label     — volt chip clear of the cutout face region (zero overlap)
#   BF-empty     — canvas-scene empty ratio <= 0.10 (was 0.20 in v45)
# Keep-out rule v46: top keep-out (y<14%) stays volt-free on canvas scenes; the deep
# bottom UI zone (y>=89.5%) stays volt-free; the BF fill band (y65-89.5%) is AUTHORIZED
# for fill elements (volt chip + live cutout) per owner instruction.
import json, subprocess, sys, os
import numpy as np
import cv2

P45 = "/home/z/my-project/scripts/p45"
P46 = "/home/z/my-project/scripts/p46"
REPO = "/home/z/my-project/scripts/p37/repo"
MASTER = sys.argv[1] if len(sys.argv) > 1 else f"{P46}/r46/out/v46_ig.mp4"
TARGET = sys.argv[2] if len(sys.argv) > 2 else "ig"
OUTJSON = sys.argv[3] if len(sys.argv) > 3 else f"{P46}/out/layout_assert_{TARGET}.json"

L = json.load(open(f"{REPO}/layouts/volt_layout.json"))
G = json.load(open(f"{P46}/r46/src/volt_geometry.json"))["targets"][TARGET]
FACE = json.load(open(f"{P45}/r45/public/measured_face.json"))
W, H, FPS = L["canvas"]["w"], L["canvas"]["h"], L["canvas"]["fps"]
VOLT_RGB = np.array([216, 243, 74], dtype=np.int16)
TOL = 60
BF = L["bottom_fill"]
BAND = [int(BF["fill_band"][0] * H), int(BF["fill_band"][1] * H)]

safe = G["safe"]
keepout_top = (0, safe["top"])
keepout_deepbot = (int(BF["fill_band"][1] * H), H)

cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

def get_frame(cap, fidx):
    cap.set(cv2.CAP_PROP_POS_FRAMES, fidx)
    ok, img = cap.read()
    return img if ok else None

def volt_pixels(img):
    bgr = img.astype(np.int16)
    d = np.abs(bgr - VOLT_RGB[::-1]).sum(axis=2)
    return d < TOL

def rect_overlap(a, b, margin=0):
    ax0, ay0, ax1, ay1 = a[0]-margin, a[1]-margin, a[2]+margin, a[3]+margin
    return not (ax1 <= b[0] or b[2] <= ax0 or ay1 <= b[1] or b[3] <= ay0)

def in_rect(a, b):
    return a[0] >= b[0] and a[1] >= b[1] and a[2] <= b[2] and a[3] <= b[3]

SCENES = {
    "coldopen": (0, 65),
    "w1": (66, 257),
    "e2": (258, 390),
    "e3": (390, 450),
    "list1": (450, 651),
    "w2": (651, 749),
    "settle": (750, 756),
    "e5": (757, 978),
    "list2": (978, 1176),
    "w3": (1176, 1309),
    "outro": (1310, 1371),
}

def elements_for(scene, f):
    g = G
    els = []
    if scene == "coldopen":
        els.append(("hook", (int(W/2-g["hook"]["max_w"]/2), g["hook"]["top"],
                             int(W/2+g["hook"]["max_w"]/2), g["hook"]["top"] + 96)))
    elif scene == "w1":
        els.append(("caption", (0, G_cap_top(), W, G_cap_top() + 76)))
    elif scene == "e2":
        els.append(("profile_card", (110, 320, 610, 690)))
    elif scene == "e3":
        c = g["e3"]["card"]
        els.append(("e3_card", (c["x"], c["y"], c["x"]+c["w"], c["y"]+c["h"])))
        els.append(("e3_tape", (120, g["e3"]["tape"]["y"], 600, g["e3"]["tape"]["y"]+50)))
    elif scene == "list1":
        e = g["e4_listicle1"]
        els.append(("header", (56, e["header_top"], 500, e["header_top"]+78)))
        els.append(("rows", (56, e["rows"]["top"], 664, e["rows"]["bottom"])))
        if f > 560:
            els.append(("tape", (140, e["tape"]["y"], 580, e["tape"]["y"]+50)))
        els.append(("mini_card", (e["mini_card"]["x"], e["mini_card"]["y"],
                                   e["mini_card"]["x"]+e["mini_card"]["w"], e["mini_card"]["y"]+e["mini_card"]["h"])))
        els.append(("fill_panel", (e["fill_panel"]["x"], e["fill_panel"]["y"],
                                    e["fill_panel"]["x"]+e["fill_panel"]["w"], e["fill_panel"]["y"]+e["fill_panel"]["h"])))
        els.append(("left_sliver", (e["left_sliver"]["x"], e["left_sliver"]["y"],
                                     e["left_sliver"]["x"]+e["left_sliver"]["w"], e["left_sliver"]["y"]+e["left_sliver"]["h"])))
        c = e["cutout"]
        els.append(("cutout_l1", (c["x"], c["y"], c["x"]+c["w"], c["y"]+c["h"])))
        lt = e["label_tape"]
        els.append(("label_l1", (lt["x"], lt["y"], lt["x"]+lt["w"], lt["y"]+lt["h"])))
    elif scene == "e5":
        for i, p in enumerate(g["e5"]["pills"]):
            if f > 772 + i*34:
                els.append((f"pill{i+1}", (p["x"], p["y"], p["x"]+p["w"], p["bottom"])))
    elif scene == "list2":
        e = g["e4_listicle2"]
        els.append(("header", (56, e["header_top"], 500, e["header_top"]+78)))
        els.append(("rows", (56, e["rows"]["top"], 664, e["rows"]["bottom"])))
        els.append(("mini_card", (e["mini_card"]["x"], e["mini_card"]["y"],
                                   e["mini_card"]["x"]+e["mini_card"]["w"], e["mini_card"]["y"]+e["mini_card"]["h"])))
        els.append(("fill_panel", (e["fill_panel"]["x"], e["fill_panel"]["y"],
                                    e["fill_panel"]["x"]+e["fill_panel"]["w"], e["fill_panel"]["y"]+e["fill_panel"]["h"])))
        els.append(("left_sliver", (e["left_sliver"]["x"], e["left_sliver"]["y"],
                                     e["left_sliver"]["x"]+e["left_sliver"]["w"], e["left_sliver"]["y"]+e["left_sliver"]["h"])))
        c = e["cutout"]
        els.append(("cutout_l2", (c["x"], c["y"], c["x"]+c["w"], c["y"]+c["h"])))
        lt = e["label_tape"]
        els.append(("label_l2", (lt["x"], lt["y"], lt["x"]+lt["w"], lt["y"]+lt["h"])))
    elif scene == "w3":
        els.append(("caption_to_40.97", (0, G_cap_top(), W, G_cap_top()+76))) if f < 1229 else None
        if f >= 1229:
            els.append(("w3_tape", (100, g["w3_tape"]["y"], 620, g["w3_tape"]["y"]+50)))
    elif scene == "outro":
        els.append(("outro_text", (60, g["outro"]["text_top"], 660, g["outro"]["text_top"]+330)))
    return [e for e in els if e]

def G_cap_top():
    return G["caption"]["band"][1] - 4 - 63.2

cap = cv2.VideoCapture(MASTER)
report = {"target": TARGET, "master": MASTER, "phase": "46",
          "engine": "cv2 decode for measurement only; render engine = Remotion 4.0.547 local",
          "checks": [], "violations": []}

def add(name, ok, detail):
    report["checks"].append({"check": name, "ok": bool(ok), **detail})
    if not ok:
        report["violations"].append({"check": name, **detail})

# ---- 1. keep-out zones: top zone volt-free on canvas scenes; DEEP bottom (y>=89.5%) volt-free ----
canvas_scenes = {"coldopen": SCENES["coldopen"], "e3": (424, SCENES["e3"][1]),
                 "list1": SCENES["list1"], "list2": SCENES["list2"], "outro": SCENES["outro"]}
worst = {"top": 0, "deep_bottom": 0}
for scene, (a, b) in canvas_scenes.items():
    for fidx in range(a, b+1, 6):
        img = get_frame(cap, fidx)
        if img is None: continue
        vp = volt_pixels(img)
        top_px = int(vp[keepout_top[0]:keepout_top[1], :].sum())
        bot_px = int(vp[keepout_deepbot[0]:keepout_deepbot[1], :].sum())
        worst["top"] = max(worst["top"], top_px); worst["deep_bottom"] = max(worst["deep_bottom"], bot_px)
add("keepout_volt_free_canvas_scenes", worst["top"] == 0 and worst["deep_bottom"] == 0,
    {"worst_top_px": worst["top"], "worst_deep_bottom_px": worst["deep_bottom"],
     "zones": {"top": keepout_top, "deep_bottom": keepout_deepbot,
               "note": "BF fill band y65-89.5% authorized for fill elements (PHASE 46)"}})

# ---- 2. BF-band: fill pixels present EVERY SparkleList frame in y65-89.5% ----
band_def = []
for scene, (a, b) in (("list1", (451, 651)), ("list2", (979, 1176))):
    worst_frame = None; min_px = 10**9
    for fidx in range(a, b+1, 2):
        img = get_frame(cap, fidx)
        if img is None: continue
        band = img[BAND[0]:BAND[1], :, :]
        nonwhite = int((band.min(axis=2) < 215).sum())   # grid+white bg is >=225 everywhere
        min_px = min(min_px, nonwhite)
        if min_px == nonwhite:
            worst_frame = fidx
    band_def.append({"scene": scene, "min_fill_px": min_px, "worst_frame": worst_frame,
                     "threshold": BF["min_band_fill_px"], "ok": min_px >= BF["min_band_fill_px"]})
add("bf_band_filled_every_frame", all(x["ok"] for x in band_def), {"scenes": band_def, "band_y": BAND})

# ---- 3. BF-zone: cutout inside x14.5-85.5% / y62-89.5% incl. max-scale growth ----
zone_detail = []
for k in ("e4_listicle1", "e4_listicle2"):
    c = G[k]["cutout"]; z = c["zone"]; ms = c["max_scale"]
    # transformOrigin bottom-right: growth extends up/left only
    top_at_max = c["y"] - c["h"] * (ms - 1)
    left_at_max = c["x"] - c["w"] * (ms - 1)
    ok = (left_at_max >= z["x"][0] and c["x"] + c["w"] <= z["x"][1]
          and top_at_max >= z["y"][0] and c["y"] + c["h"] <= z["y"][1])
    zone_detail.append({"scene": k, "bbox": [c["x"], c["y"], c["x"]+c["w"], c["y"]+c["h"]],
                        "top_at_max_scale": round(top_at_max, 1), "head_min_y": z["y"][0], "ok": ok})
add("bf_cutout_in_zone_head_below_62", all(x["ok"] for x in zone_detail), {"scenes": zone_detail})

# ---- 4. BF-label: volt chip never touches the cutout face region (top 45%) ----
label_detail = []
for k in ("e4_listicle1", "e4_listicle2"):
    c = G[k]["cutout"]; lt = G[k]["label_tape"]
    face_r = (c["x"], c["y"], c["x"]+c["w"], c["y"]+int(c["h"]*0.45))
    lb = (lt["x"], lt["y"], lt["x"]+lt["w"], lt["y"]+lt["h"])
    label_detail.append({"scene": k, "face_region": face_r, "label": lb,
                         "ok": not rect_overlap(face_r, lb, margin=6)})
add("bf_label_clear_of_cutout_face", all(x["ok"] for x in label_detail), {"scenes": label_detail})

# ---- 5. face audit (v45 logic; cutout registered as footage content) ----
footage_cards = []
c3 = G["e3"]["card"]; footage_cards.append(("e3_card", (c3["x"], c3["y"], c3["x"]+c3["w"], c3["y"]+c3["h"])))
for k in ("e4_listicle1", "e4_listicle2"):
    m = G[k]["mini_card"]
    footage_cards.append((k+"_mini", (m["x"], m["y"], m["x"]+m["w"], m["y"]+m["h"])))
    cu = G[k]["cutout"]
    footage_cards.append((k+"_cutout", (cu["x"], cu["y"], cu["x"]+cu["w"], cu["y"]+cu["h"])))

face_frames = 0; face_viol = []
step = 8
for fidx in range(0, 1372, step):
    img = get_frame(cap, fidx)
    if img is None: continue
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = cascade.detectMultiScale(gray, 1.1, 6, minSize=(120, 120), maxSize=(500, 500))
    if len(faces) == 0: continue
    scene = next((s for s, (a, b) in SCENES.items() if a <= fidx <= b), None)
    els = elements_for(scene, fidx)
    for (x, y, w, h) in faces:
        fb = (int(x), int(y), int(x+w), int(y+h))
        face_frames += 1
        # footage-content faces: exempt when the MAJORITY of the cascade box sits inside a
        # footage card (mini-card / e3 card / live cutout). Cascade boxes overshoot the hairline
        # by ~5-15%, so strict containment false-positives on the cutout face at the bbox edge.
        fa = max(1, (fb[2]-fb[0]) * (fb[3]-fb[1]))
        inside_card = False
        for _, rc in footage_cards:
            ix0, iy0 = max(fb[0], rc[0]), max(fb[1], rc[1])
            ix1, iy1 = min(fb[2], rc[2]), min(fb[3], rc[3])
            if ix1 > ix0 and iy1 > iy0 and ((ix1-ix0) * (iy1-iy0)) / fa >= 0.55:
                inside_card = True
                break
        if inside_card:
            continue
        for (name, eb) in els:
            if rect_overlap(fb, eb, margin=2):
                face_viol.append({"frame": fidx, "scene": scene, "element": name,
                                  "face": fb, "element_bbox": eb})
add("face_zero_overlap", len(face_viol) == 0,
    {"faces_checked": face_frames, "violations": face_viol[:12], "n_violations": len(face_viol)})

# ---- 6. caption band (unchanged v45 check) ----
cap_ok = True; cap_detail = []
punch = G["punch"]
for key, win in [("w1_caption", (66, 258)), ("w2_caption", (651, 750)), ("w3_tape", (1176, 1229))]:
    p = punch[key]
    box_top = max(p["chin_out"] + 16, G["caption"]["band"][1] - 4 - 63.2)
    ok_band = box_top >= G["caption"]["band"][0] and box_top + 63.2 <= G["caption"]["band"][1]
    ok_face = box_top >= p["chin_out"] + 14
    cap_ok &= ok_band and ok_face
    cap_detail.append({"window": key, "box_top": box_top, "chin_out": p["chin_out"],
                       "band": G["caption"]["band"], "ok_band": ok_band, "ok_face": ok_face})
add("caption_band_and_face", cap_ok, {"windows": cap_detail})

# ---- 7. hook band ----
h = G["hook"]
add("hook_in_band", h["top"] >= h["band"][0] and h["top"] + 96 <= h["band"][1] + 6,
    {"hook_top": h["top"], "band": h["band"]})

# ---- 8. E3 card ratio + tape slot ----
e3 = G["e3"]
add("e3_card_ratio", e3["card_w_ratio"] >= L["rules"]["e3_card_min_w_ratio"],
    {"ratio": e3["card_w_ratio"], "min": L["rules"]["e3_card_min_w_ratio"]})
add("e3_tape_in_safe", e3["tape"]["y"] + 50 <= safe["bottom"], {"tape_bottom": e3["tape"]["y"]+50, "safe_bottom": safe["bottom"]})

# ---- 9. E4 empty ratio (BF4: 0.10) ----
for k in ("e4_listicle1", "e4_listicle2"):
    add(f"{k}_empty_ratio", G[k]["empty_ratio"] <= L["rules"]["empty_max_canvas_scenes"],
        {"empty_ratio": G[k]["empty_ratio"], "limit": L["rules"]["empty_max_canvas_scenes"]})

# ---- 10. E5 pills ----
fb = G["e5"]["face_box"]; m = L["rules"]["e5_pill_margin_face_px"]
pill_ok = True; pill_detail = []
for i, p in enumerate(G["e5"]["pills"]):
    in_safe = p["x"] >= safe["left"] and p["x"]+p["w"] <= safe["right"] and p["y"] >= safe["top"] and p["bottom"] <= safe["bottom"]
    face_clear = p["bottom"] <= fb["y0"] - 6 or p["x"]+p["w"] <= fb["x0"] - m or p["x"] >= fb["x1"] + m
    pill_ok &= in_safe and face_clear
    pill_detail.append({"pill": i+1, "in_safe": in_safe, "face_clear": face_clear})
add("e5_pills_safe_and_face_clear", pill_ok, {"pills": pill_detail, "face_box": fb})

# ---- 11. w3 tape ----
t3 = G["w3_tape"]
add("w3_tape_face_safe", t3["y"] >= punch["w3_tape"]["chin_out"] + L["rules"]["face_margin_px"]
    and t3["y"] + t3["h"] <= safe["bottom"],
    {"tape_y": t3["y"], "chin_out": punch["w3_tape"]["chin_out"], "tape_bottom": t3["y"]+t3["h"], "safe_bottom": safe["bottom"]})

# ---- 12. pacing ----
PACING_SCENES = {"coldopen": (0,65), "w1": (66,257), "e2": (258,389), "e3": (390,449),
                 "list1": (450,650), "w2_e5_footage": (651,977), "list2": (978,1175),
                 "w3": (1176,1309), "outro": (1310,1371)}
min_shot = min((b-a)/FPS for (a, b) in PACING_SCENES.values())
add("min_shot_1.2s", min_shot >= L["rules"]["min_shot_s"] - 0.01, {"min_shot_s": round(min_shot, 3)})
stag = G["e4_listicle1"]["rows"]["stagger_frames"]
add("listicle_stagger_0.8s", abs(stag/FPS - L["rules"]["listicle_stagger_s"]) < 0.02, {"stagger_s": round(stag/FPS, 3)})
hold1 = (SCENES["list1"][1] - (SCENES["list1"][0] + 16 + 2*stag + 13)) / FPS
hold2 = (SCENES["list2"][1] - (SCENES["list2"][0] + 16 + 2*stag + 13)) / FPS
add("full_list_hold_1.5s", hold1 >= L["rules"]["list_full_hold_s"] and hold2 >= L["rules"]["list_full_hold_s"],
    {"list1_hold_s": round(hold1, 2), "list2_hold_s": round(hold2, 2)})

cap.release()
report["safe_column"] = safe
report["bf"] = {"fill_band_y": BAND, "cutout_zone": BF["cutout_zone"],
                "empty_limit": L["rules"]["empty_max_canvas_scenes"]}
os.makedirs(os.path.dirname(OUTJSON), exist_ok=True)
json.dump(report, open(OUTJSON, "w"), indent=1)
nv = len(report["violations"])
print(f"LAYOUT ASSERT [{TARGET}] {MASTER}: {len(report['checks'])} checks, {nv} violations")
for c in report["checks"]:
    print(f"  {'PASS' if c['ok'] else 'FAIL'} {c['check']} {json.dumps({k:v for k,v in c.items() if k not in ('check','ok')})[:170]}")
sys.exit(0 if nv == 0 else 1)
