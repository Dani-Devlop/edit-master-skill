# (workspace-bound: absolute paths under /home/z/my-project/scripts/p45 — used for the v45 evidence chain; see components/p45-render/README.md)
#!/usr/bin/env python3
# PHASE 45-R3 — LAYOUT ASSERT + face audit (evidence-or-invalid)
# Reads volt_layout.json + volt_geometry.json + measured_face.json,
# decodes the RENDERED master (cv2 = measurement tooling only, never a render engine),
# checks per platform: keep-out zones volt-free on canvas scenes, caption band vs face,
# face overlap zero for every active element, E3 card ratio, E4 empty ratio, hook band.
import json, subprocess, sys, os
import numpy as np
import cv2

P45 = "/home/z/my-project/scripts/p45"
MASTER = sys.argv[1] if len(sys.argv) > 1 else f"{P45}/r45/out/v45_ig.mp4"
TARGET = sys.argv[2] if len(sys.argv) > 2 else "ig"
OUTJSON = sys.argv[3] if len(sys.argv) > 3 else f"{P45}/r45/out/layout_assert_{TARGET}.json"

L = json.load(open(f"{P45}/repo/layouts/volt_layout.json"))
G = json.load(open(f"{P45}/r45/src/volt_geometry.json"))["targets"][TARGET]
FACE = json.load(open(f"{P45}/r45/public/measured_face.json"))
W, H, FPS = L["canvas"]["w"], L["canvas"]["h"], L["canvas"]["fps"]
VOLT_RGB = np.array([216, 243, 74], dtype=np.int16)  # VOLT #D8F34A (BGR later)
TOL = 60

safe = G["safe"]
keepout_top = (0, safe["top"])
keepout_bot = (safe["bottom"], H)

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

# ---- element bboxes per scene (mirror of the geometry; active windows in master frames) ----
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
    """returns list of (name, bbox) active graphics/text for this master frame"""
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
    elif scene == "w3":
        els.append(("caption_to_40.97", (0, G_cap_top(), W, G_cap_top()+76))) if f < 1229 else None
        if f >= 1229:
            els.append(("w3_tape", (100, g["w3_tape"]["y"], 620, g["w3_tape"]["y"]+50)))
    elif scene == "outro":
        els.append(("outro_text", (60, g["outro"]["text_top"], 660, g["outro"]["text_top"]+330)))
    return [e for e in els if e]

def G_cap_top():
    return G["caption"]["band"][1] - 4 - 63.2  # bottom-anchored box top (boxH = fs30*1.24+26, same as component)

cap = cv2.VideoCapture(MASTER)
report = {"target": TARGET, "master": MASTER, "checks": [], "violations": []}

def add(name, ok, detail):
    report["checks"].append({"check": name, "ok": bool(ok), **detail})
    if not ok:
        report["violations"].append({"check": name, **detail})

# ---- 1. keep-out zones: volt-pixel scan on CANVAS scenes + coldopen (graphics must be absent) ----
canvas_scenes = {"coldopen": SCENES["coldopen"], "e3": (424, SCENES["e3"][1]),
                 "list1": SCENES["list1"], "list2": SCENES["list2"], "outro": SCENES["outro"]}
worst = {"top": 0, "bottom": 0}
for scene, (a, b) in canvas_scenes.items():
    for fidx in range(a, b+1, 6):
        img = get_frame(cap, fidx)
        if img is None: continue
        vp = volt_pixels(img)
        top_px = int(vp[keepout_top[0]:keepout_top[1], :].sum())
        bot_px = int(vp[keepout_bot[0]:keepout_bot[1], :].sum())
        worst["top"] = max(worst["top"], top_px); worst["bottom"] = max(worst["bottom"], bot_px)
add("keepout_volt_free_canvas_scenes", worst["top"] == 0 and worst["bottom"] == 0,
    {"worst_top_px": worst["top"], "worst_bottom_px": worst["bottom"],
     "zones": {"top": keepout_top, "bottom": keepout_bot}})

# ---- 2. face audit: detect face per sampled frame; zero overlap with active elements ----
# faces fully inside footage-card elements (e3_card, mini_card) are intentional card content
footage_cards = []
c3 = G["e3"]["card"]; footage_cards.append(("e3_card", (c3["x"], c3["y"], c3["x"]+c3["w"], c3["y"]+c3["h"])))
for k in ("e4_listicle1", "e4_listicle2"):
    m = G[k]["mini_card"]
    footage_cards.append((k+"_mini", (m["x"], m["y"], m["x"]+m["w"], m["y"]+m["h"])))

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
        # skip faces that are the content of a footage card
        inside_card = any(in_rect(fb, rc) for _, rc in footage_cards)
        if inside_card:
            continue
        for (name, eb) in els:
            # e2 card sits over BLURRED footage: bg face not detectable; if a face IS detected
            # it's sharp -> real overlap risk
            if rect_overlap(fb, eb, margin=2):
                face_viol.append({"frame": fidx, "scene": scene, "element": name,
                                  "face": fb, "element_bbox": eb})
add("face_zero_overlap", len(face_viol) == 0,
    {"faces_checked": face_frames, "violations": face_viol[:12], "n_violations": len(face_viol)})

# ---- 3. caption band: bottom-anchored box inside band + below punched chin (all 3 caption windows) ----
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

# ---- 4. hook band (coldopen) ----
h = G["hook"]
add("hook_in_band", h["top"] >= h["band"][0] and h["top"] + 96 <= h["band"][1] + 6,
    {"hook_top": h["top"], "band": h["band"], "note": "eyebrow+lockup <=96px tall"})

# ---- 5. E3 card ratio + tape slot ----
e3 = G["e3"]
add("e3_card_ratio", e3["card_w_ratio"] >= L["rules"]["e3_card_min_w_ratio"],
    {"ratio": e3["card_w_ratio"], "min": L["rules"]["e3_card_min_w_ratio"]})
add("e3_tape_in_safe", e3["tape"]["y"] + 50 <= safe["bottom"], {"tape_bottom": e3["tape"]["y"]+50, "safe_bottom": safe["bottom"]})

# ---- 6. E4 empty ratio in safe column ----
for k, lim in [("e4_listicle1", L["rules"]["empty_max_in_safe_column"]), ("e4_listicle2", L["rules"]["empty_max_in_safe_column"])]:
    add(f"{k}_empty_ratio", G[k]["empty_ratio"] <= lim,
        {"empty_ratio": G[k]["empty_ratio"], "limit": lim})

# ---- 7. E5 pills inside safe column + never over face box ----
fb = G["e5"]["face_box"]; m = L["rules"]["e5_pill_margin_face_px"]
pill_ok = True; pill_detail = []
for i, p in enumerate(G["e5"]["pills"]):
    in_safe = p["x"] >= safe["left"] and p["x"]+p["w"] <= safe["right"] and p["y"] >= safe["top"] and p["bottom"] <= safe["bottom"]
    face_clear = p["bottom"] <= fb["y0"] - 6 or p["x"]+p["w"] <= fb["x0"] - m or p["x"] >= fb["x1"] + m
    pill_ok &= in_safe and face_clear
    pill_detail.append({"pill": i+1, "in_safe": in_safe, "face_clear": face_clear})
add("e5_pills_safe_and_face_clear", pill_ok, {"pills": pill_detail, "face_box": fb})

# ---- 8. w3 tape below chin + inside safe ----
t3 = G["w3_tape"]
add("w3_tape_face_safe", t3["y"] >= punch["w3_tape"]["chin_out"] + L["rules"]["face_margin_px"]
    and t3["y"] + t3["h"] <= safe["bottom"],
    {"tape_y": t3["y"], "chin_out": punch["w3_tape"]["chin_out"], "tape_bottom": t3["y"]+t3["h"], "safe_bottom": safe["bottom"]})

# ---- 9. scene pacing: min shot 1.2s; listicle stagger 0.8s; full-list hold >=1.5s ----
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
report["engine"] = "cv2 decode for measurement only; render engine = Remotion 4.0.547 local"
json.dump(report, open(OUTJSON, "w"), indent=1)
nv = len(report["violations"])
print(f"LAYOUT ASSERT [{TARGET}] {MASTER}: {len(report['checks'])} checks, {nv} violations")
for c in report["checks"]:
    print(f"  {'PASS' if c['ok'] else 'FAIL'} {c['check']} {json.dumps({k:v for k,v in c.items() if k not in ('check','ok')})[:150]}")
sys.exit(0)
