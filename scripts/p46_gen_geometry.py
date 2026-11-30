#!/usr/bin/env python3
# PHASE 46 — geometry generator (v46 bottom-fill):
#   layouts/volt_layout.json (phase 46, bottom_fill + e4_fill.v46) + measured_face.json
#   + cutout_meta.json (built by build_cutouts.py)
#   -> r46/public/volt_geometry.json + repo/layouts/volt_geometry_ig.json
# Same contract as PHASE 45 (single source of truth for component + auditor), extended with:
#   e4.cutout      — live speaker display bbox (bottom-right anchor, zone-clamped)
#   e4.label_tape  — volt chip "FROM THE EDIT DESK" beside the cutout (grey mono is gone)
#   e4.left_sliver — halftone sliver closing the left gutter
#   e4.fill_panel  — v46 panel x250-677, y588-805 (closes rows->fill gap + right gutter)
#   e4.strip.h     — 113 (closes strip->rows gap)
#   empty_ratio    — clipped to the safe column, limit 0.10 (BF4)
import json, os

P45 = "/home/z/my-project/scripts/p45"
P46 = "/home/z/my-project/scripts/p46"
REPO = "/home/z/my-project/scripts/p37/repo"
LAYOUT = json.load(open(f"{REPO}/layouts/volt_layout.json"))
FACE = json.load(open(f"{P45}/r45/public/measured_face.json"))
META = json.load(open(f"{P46}/cutout_meta.json"))

W = LAYOUT["canvas"]["w"]; H = LAYOUT["canvas"]["h"]; FPS = LAYOUT["canvas"]["fps"]
R = LAYOUT["rules"]; PUNCH = LAYOUT["punch"]
E3 = LAYOUT["e3_card"]; E4F = LAYOUT["e4_fill"]
BF = LAYOUT["bottom_fill"]; V46 = E4F["v46"]

F = lambda x: round(x)
G = {}

def clip_rect(r, safe):
    x0 = max(r["x"], safe["left"]); y0 = max(r["y"], safe["top"])
    x1 = min(r["x"] + r["w"], safe["right"]); y1 = min(r["y"] + r["h"], safe["bottom"])
    return {"x": x0, "y": y0, "w": max(0, x1 - x0), "h": max(0, y1 - y0)}

for target, L in LAYOUT["platforms"].items():
    safe_top = F(L["top_keepout"] * H)
    safe_bot = F(L["bottom_keepout"] * H)
    safe_l = F(L["safe_x"][0] * W)
    safe_r = F(L["safe_x"][1] * W)
    hook_top = F(L["hook_band"][0] * H)
    hook_bot = F(L["hook_band"][1] * H)
    cap_top = F(L["caption_band"][0] * H)
    cap_bot = F(L["caption_band"][1] * H)
    safe = {"top": safe_top, "bottom": safe_bot, "left": safe_l, "right": safe_r}
    g = {
        "label": L["label"],
        "safe": safe,
        "hook": {
            "top": hook_top, "band": [hook_top, hook_bot],
            "max_w": F(L["hook_max_w"] * W),
            "eyebrow_fs": 15, "lockup_fs": 66,
            "confetti_y": [hook_bot + 8, 640], "confetti_x": [30, 690],
        },
        "caption": {
            "top": cap_top, "band": [cap_top, cap_bot],
            "max_w": F(L["caption_max_w"] * W),
        },
    }

    # ---- punch per caption window (unchanged from v45) ----
    chin_target = cap_top - PUNCH["chin_gap_px"]
    punch = {}
    for win in ["w1_caption", "w2_caption", "w3_tape"]:
        fw = FACE["windows"][{"w3_tape": "w3_tape_caption"}.get(win, win)]
        s = round(PUNCH["max_scale"], 4)
        chin_out = round(H - s * (H - fw["chin_max"]), 1)
        punch[win] = {
            "scale": s, "anchor_y": fw["chin_max"], "cx": fw["cx_median"],
            "chin_out": chin_out,
            "head_top_out": round(chin_out + s * (fw["head_top_min"] - fw["chin_max"]), 1),
            "frames": None,
        }
    g["punch"] = punch
    g["chin_target"] = chin_target

    # ---- E3 shrink-through (unchanged from v45) ----
    fw3 = FACE["windows"]["w_e3_hold"]
    card_w = F(E3["final_w_ratio"] * W)
    card_top = safe_top + 4
    crop_h = (fw3["chin_max"] + E3["crop_pad_bottom_px"]) - (fw3["head_top_min"] - E3["crop_pad_top_px"])
    tape_h = 46; tape_gap = 12
    card_h = (safe_bot - 8) - card_top - tape_h - tape_gap
    s3 = card_h / crop_h
    crop_w = round(card_w / s3)
    crop_x0 = max(0, min(W - crop_w, fw3["cx_median"] - crop_w // 2))
    crop_y0 = max(0, min(H - crop_h, fw3["head_top_min"] - E3["crop_pad_top_px"]))
    g["e3"] = {
        "card": {"x": (W - card_w) // 2, "y": card_top, "w": card_w, "h": card_h},
        "card_w_ratio": round(card_w / W, 4),
        "crop": {"x": crop_x0, "y": crop_y0, "w": crop_w, "h": int(crop_h)},
        "scale": round(s3, 4),
        "tape": {"y": card_top + card_h + tape_gap, "h": tape_h},
        "face_window": "w_e3_hold",
    }

    # ---- E4 listicle v46: rows + tape + mini-card (all v45-identical) + BF fill ----
    def e4(list_window, with_tape, scene_key):
        fw = FACE["windows"][list_window]
        header_top = safe_top + 7
        strip = {"x": safe_l, "y": safe_top, "w": safe_r - safe_l, "h": V46["strip_h"]}
        rows_top = safe_top + 113
        rows_bot = 588
        stagger = F(R["listicle_stagger_s"] * FPS)
        padT = E4F["mini_card_crop_pad_top_px"]; padB = E4F["mini_card_crop_pad_bottom_px"]
        m_crop_h = (fw["chin_max"] + padB) - (fw["head_top_min"] - padT)
        y_mini = 600 if not with_tape else 658
        m_h = safe_bot - 4 - y_mini
        m_s = m_h / m_crop_h
        m_w = E4F["mini_card_w"]
        m_crop_w = round(m_w / m_s)
        m_crop_x0 = max(0, min(W - m_crop_w, fw["cx_median"] - m_crop_w // 2))
        m_crop_y0 = max(0, min(H - m_crop_h, fw["head_top_min"] - padT))
        tape_rect = {"y": 600, "h": 46} if with_tape else None
        panel = {"x": V46["panel"]["x"], "y": V46["panel"]["y"],
                 "w": safe_r - V46["panel"]["x"], "h": V46["panel"]["bottom"] - V46["panel"]["y"]}
        sliver = {"x": V46["left_sliver"]["x"], "y": V46["left_sliver"]["y"],
                  "w": V46["left_sliver"]["w"],
                  "h": V46["left_sliver"]["bottom"] - V46["left_sliver"]["y"]}

        # ---- BF2 live cutout: bottom-right anchor inside the cutout zone ----
        cm = META[scene_key]
        cw, chh = cm["canvas_size"]
        disp_h = BF["cutout_display_h"]
        disp_s = disp_h / chh
        disp_w = round(cw * disp_s)
        ax1 = F(BF["cutout_zone"]["x"][1] * W)         # right anchor = 85.5%W
        ay1 = F(BF["cutout_zone"]["y"][1] * H)         # bottom anchor = 89.5%H
        cx1 = min(ax1, safe_r - 2)
        cy1 = min(ay1, H - 2)
        cut = {
            "x": cx1 - disp_w, "y": cy1 - disp_h, "w": disp_w, "h": disp_h,
            "scale": round(disp_s, 4), "png_dir": cm["png_dir"],
            "master_range": cm["master_range"], "src_canvas": [cw, chh],
            "zone": {"x": [F(BF["cutout_zone"]["x"][0] * W), F(BF["cutout_zone"]["x"][1] * W)],
                     "y": [F(BF["cutout_zone"]["y"][0] * H), F(BF["cutout_zone"]["y"][1] * H)]},
            "max_scale": BF["cutout_max_scale"], "breath_period_s": BF["cutout_breath_period_s"],
            "entrance_f0": 6, "fade_bottom_px": 26,
        }
        # zone containment at max scale (breathing/spring anchor = bottom-right corner)
        assert cut["x"] >= cut["zone"]["x"][0] - 1, f"cutout breaches left zone edge: {cut['x']}"
        assert cut["y"] - (cut["h"] * (cut["max_scale"] - 1)) >= cut["zone"]["y"][0] - 1, \
            f"cutout head above y62% at max scale: {cut['y']}"

        # label volt chip beside the cutout (right edge = cutout left - 14)
        label_text = BF["label_text"]
        label_w = round(len(label_text) * 8.8) + 26
        label = {"x": cut["x"] - 14 - label_w, "y": V46["label_tape"]["y"],
                 "w": label_w, "h": V46["label_tape"]["h"], "text": label_text}
        assert label["x"] >= safe_l, "label outside safe column"
        return {
            "header_top": header_top, "strip": strip,
            "rows": {"top": rows_top, "bottom": rows_bot, "stagger_frames": stagger,
                     "fs": 29, "stagger_note": "0.8s/item per L2"},
            "tape": tape_rect,
            "mini_card": {"x": 88, "y": y_mini, "w": m_w, "h": m_h,
                          "crop": {"x": m_crop_x0, "y": m_crop_y0, "w": m_crop_w, "h": int(m_crop_h)},
                          "scale": round(m_s, 4)},
            "fill_panel": panel, "left_sliver": sliver,
            "cutout": cut, "label_tape": label,
            "face_window": list_window, "scene_key": scene_key,
        }
    g["e4_listicle1"] = e4("w_listicle1", True, "l1")
    g["e4_listicle2"] = e4("w_listicle2", False, "l2")

    # ---- E5 pill cards (unchanged from v45) ----
    fw5 = FACE["windows"]["w_e5_cards"]
    m = R["e5_pill_margin_face_px"]
    face_y0 = fw5["face_y0_min"]
    pills = []
    pills.append({"x": safe_l, "y": 196, "w": 250, "q": 0})
    pills.append({"x": 468, "y": 272, "w": safe_r - 468, "q": 1})
    pills.append({"x": safe_l, "y": 368, "w": 240, "q": 2})
    for p in pills:
        p["h"] = 78
        p["bottom"] = p["y"] + p["h"]
        assert p["bottom"] <= face_y0 - 6 or p["x"] + p["w"] <= fw5["x0_min"] - m or p["x"] >= fw5["x1_max"] + m, \
            f"pill over face: {p} face_y0={face_y0}"
        assert p["y"] >= safe_top and p["bottom"] <= safe_bot and p["x"] >= safe_l and p["x"] + p["w"] <= safe_r, \
            f"pill outside safe column: {p}"
    g["e5"] = {
        "pills": pills, "face_box": {"x0": fw5["x0_min"], "x1": fw5["x1_max"], "y0": face_y0, "y1": fw5["chin_max"]},
        "quotes": [
            ["Interested in", "what I\u2019m creating"],
            ["Creator", "& freelancer"],
            ["Not a", "VANITY number"],
        ],
        "face_window": "w_e5_cards",
    }

    # ---- w3 tape (unchanged) ----
    g["w3_tape"] = {
        "y": round(punch["w3_tape"]["chin_out"] + R["face_margin_px"] + 2), "h": 46,
        "f0": 1229, "text": "GIVING VIRALIZED A GO",
        "note": "punch puts chin at chin_target; tape below chin (V5-TAPE allowed zone), inside safe column",
    }

    # ---- outro (unchanged) ----
    g["outro"] = {"text_top": 420, "confetti_y": [190, 640], "confetti_x": [30, 690]}

    # ---- empty ratio: canvas scenes (the two listicles), BF4 limit 0.10 ----
    def union_area(rects):
        rects = [r for r in rects if r and r["w"] > 0 and r["h"] > 0]
        xs = sorted({r["x"] for r in rects} | {r["x"] + r["w"] for r in rects})
        ys = sorted({r["y"] for r in rects} | {r["y"] + r["h"] for r in rects})
        area = 0
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                cxm = (xs[i] + xs[i + 1]) / 2; cym = (ys[j] + ys[j + 1]) / 2
                if any(r["x"] <= cxm <= r["x"] + r["w"] and r["y"] <= cym <= r["y"] + r["h"] for r in rects):
                    area += (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j])
        return area
    safe_area = (safe_r - safe_l) * (safe_bot - safe_top)
    def empty_ratio(e4g, with_tape):
        rects = [e4g["strip"], e4g["mini_card"], e4g["fill_panel"], e4g["left_sliver"]]
        rects.append({"x": 56, "y": e4g["rows"]["top"], "w": 608, "h": e4g["rows"]["bottom"] - e4g["rows"]["top"]})
        if with_tape:
            rects.append({"x": 140, "y": e4g["tape"]["y"], "w": 440, "h": 46})
        # fill-band elements clipped into the safe column (they do cover its bottom sliver)
        rects.append(clip_rect(e4g["cutout"], safe))
        rects.append(clip_rect(e4g["label_tape"], safe))
        return round(1 - union_area(rects) / safe_area, 4)
    lim = R["empty_max_canvas_scenes"]
    g["e4_listicle1"]["empty_ratio"] = empty_ratio(g["e4_listicle1"], True)
    g["e4_listicle2"]["empty_ratio"] = empty_ratio(g["e4_listicle2"], False)
    assert g["e4_listicle1"]["empty_ratio"] <= lim, f"list1 empty {g['e4_listicle1']['empty_ratio']} > {lim}"
    assert g["e4_listicle2"]["empty_ratio"] <= lim, f"list2 empty {g['e4_listicle2']['empty_ratio']} > {lim}"
    # e3 scene ratio (legacy 0.20 limit — e3 is passthrough in v46, untouched)
    e3u = [g["e3"]["card"], {"x": 140, "y": g["e3"]["tape"]["y"], "w": 440, "h": 46}]
    g["e3"]["empty_ratio"] = round(1 - union_area(e3u) / safe_area, 4)
    g["safe_area"] = safe_area

    G[target] = g

WIN_FRAMES = {"w1_caption": (66, 258), "w2_caption": (651, 750), "w3_tape": (1176, 1310)}
for t, g in G.items():
    for k, p in g["punch"].items():
        p["frames"] = list(WIN_FRAMES[k])

out = {
    "$schema": "volt-geometry-v3",
    "phase": "46",
    "source_of_truth": "scripts/p46/gen_geometry_v46.py (layout JSON phase-46 + measured face bboxes + cutout_meta)",
    "master_frames": 1372,
    "targets": G,
}
os.makedirs(f"{P46}/r46/public", exist_ok=True)
with open(f"{P46}/r46/public/volt_geometry.json", "w") as f:
    json.dump(out, f, indent=1)
with open(f"{REPO}/layouts/volt_geometry_ig.json", "w") as f:
    json.dump({"ig": G["ig"]}, f, indent=1)
print("wrote volt_geometry.json (phase 46)")
for t, g in G.items():
    for k in ("e4_listicle1", "e4_listicle2"):
        e = g[k]
        print(f"[{t}] {k}: empty={e['empty_ratio']} mini={e['mini_card']['crop']} "
              f"cutout=({e['cutout']['x']},{e['cutout']['y']},{e['cutout']['w']}x{e['cutout']['h']}) "
              f"label=({e['label_tape']['x']},{e['label_tape']['y']},{e['label_tape']['w']}x{e['label_tape']['h']})")
