# (workspace-bound: absolute paths under /home/z/my-project/scripts/p45 — used for the v45 evidence chain; see components/p45-render/README.md)
#!/usr/bin/env python3
# PHASE 45-R3 — geometry generator: layouts/volt_layout.json + measured_face.json
#   -> volt_geometry.json (per-target px geometry consumed by Volt45.tsx AND assert_layout.py)
# Single source of truth so the component and the auditor can never diverge.
import json, math

P45 = "/home/z/my-project/scripts/p45"
LAYOUT = json.load(open(f"{P45}/repo/layouts/volt_layout.json"))
FACE = json.load(open(f"{P45}/r45/public/measured_face.json"))

W = LAYOUT["canvas"]["w"]; H = LAYOUT["canvas"]["h"]; FPS = LAYOUT["canvas"]["fps"]
R = LAYOUT["rules"]
PUNCH = LAYOUT["punch"]
E3 = LAYOUT["e3_card"]; E4F = LAYOUT["e4_fill"]

F = lambda x: round(x)
G = {}  # per-target geometry

for target, L in LAYOUT["platforms"].items():
    safe_top = F(L["top_keepout"] * H)
    safe_bot = F(L["bottom_keepout"] * H)  # keep-out is [bottom_keepout, 1] -> safe ends where it starts
    safe_l = F(L["safe_x"][0] * W)
    safe_r = F(L["safe_x"][1] * W)
    hook_top = F(L["hook_band"][0] * H)
    hook_bot = F(L["hook_band"][1] * H)
    cap_top = F(L["caption_band"][0] * H)
    cap_bot = F(L["caption_band"][1] * H)
    g = {
        "label": L["label"],
        "safe": {"top": safe_top, "bottom": safe_bot, "left": safe_l, "right": safe_r},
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

    # ---- punch per caption window (chin clears caption band; head stays visible) ----
    chin_target = cap_top - PUNCH["chin_gap_px"]
    head_min = PUNCH["head_top_min_px"]
    punch = {}
    for win in ["w1_caption", "w2_caption", "w3_tape"]:
        fw = FACE["windows"][{"w3_tape": "w3_tape_caption"}.get(win, win)]
        s = round(PUNCH["max_scale"], 4)
        # bottom edge pinned exactly: D = H - chin - s*(H-chin); chin_out = H - s*(H-chin)
        chin_out = round(H - s * (H - fw["chin_max"]), 1)
        punch[win] = {
            "scale": s, "anchor_y": fw["chin_max"], "cx": fw["cx_median"],
            "chin_out": chin_out,
            "head_top_out": round(chin_out + s * (fw["head_top_min"] - fw["chin_max"]), 1),
            "frames": None,  # filled below
        }
    g["punch"] = punch
    g["chin_target"] = chin_target

    # ---- E3 shrink-through: face-anchored card, >=55%W, inside safe column ----
    fw3 = FACE["windows"]["w_e3_hold"]
    card_w = F(E3["final_w_ratio"] * W)
    card_top = safe_top + 4
    crop_h = (fw3["chin_max"] + E3["crop_pad_bottom_px"]) - (fw3["head_top_min"] - E3["crop_pad_top_px"])
    tape_h = 46; tape_gap = 12
    card_h = (safe_bot - 8) - card_top - tape_h - tape_gap  # leave tape slot below card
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

    # ---- E4 listicle: header + centered rows + tape + mini-card/halftone fill ----
    def e4(list_window, with_tape):
        fw = FACE["windows"][list_window]
        header_top = safe_top + 7
        strip = {"x": safe_l, "y": safe_top, "w": safe_r - safe_l, "h": 89}
        rows_top = safe_top + 113
        rows_bot = 588
        stagger = F(R["listicle_stagger_s"] * FPS)
        # mini footage card (portrait, full head visible) + halftone fill panel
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
        panel = {"x": 88 + m_w + 18, "y": y_mini, "w": 632 - (88 + m_w + 18), "h": m_h}
        return {
            "header_top": header_top, "strip": strip,
            "rows": {"top": rows_top, "bottom": rows_bot, "stagger_frames": stagger,
                     "fs": 29, "stagger_note": "0.8s/item per L2"},
            "tape": tape_rect,
            "mini_card": {"x": 88, "y": y_mini, "w": m_w, "h": m_h,
                          "crop": {"x": m_crop_x0, "y": m_crop_y0, "w": m_crop_w, "h": int(m_crop_h)},
                          "scale": round(m_s, 4)},
            "fill_panel": panel,
            "face_window": list_window,
        }
    g["e4_listicle1"] = e4("w_listicle1", True)
    g["e4_listicle2"] = e4("w_listicle2", False)

    # ---- E5 pill cards: sharp footage, diagonal wall stack, never over face ----
    fw5 = FACE["windows"]["w_e5_cards"]
    m = R["e5_pill_margin_face_px"]
    face_y0 = fw5["face_y0_min"]  # conservative top of detectable face
    pills = []
    # p1 left-top (above hair), p2 right (above hair edge), p3 left-mid (above face top)
    pills.append({"x": safe_l, "y": 196, "w": 250, "q": 0})
    pills.append({"x": 468, "y": 272, "w": safe_r - 468, "q": 1})
    pills.append({"x": safe_l, "y": 368, "w": 240, "q": 2})
    for p in pills:
        p["h"] = 78
        p["bottom"] = p["y"] + p["h"]
        # safety: pill bottom must clear face y0 (no overlap) or x must clear face x-range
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

    # ---- w3 tape below chin (punched) : chin sits at chin_target ----
    g["w3_tape"] = {
        "y": round(punch["w3_tape"]["chin_out"] + R["face_margin_px"] + 2), "h": 46,
        "f0": 1229, "text": "GIVING VIRALIZED A GO",
        "note": "punch puts chin at chin_target; tape below chin (V5-TAPE allowed zone), inside safe column",
    }

    # ---- outro ----
    g["outro"] = {"text_top": 420, "confetti_y": [190, 640], "confetti_x": [30, 690]}

    # ---- empty-in-safe-column ratio for canvas scenes (analytic union) ----
    def union_area(rects):
        rects = [r for r in rects if r and r["w"] > 0 and r["h"] > 0]
        # grid-merge x slabs (few rects — O(n^3) fine)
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
        rects = [e4g["strip"], e4g["mini_card"], e4g["fill_panel"]]
        rects.append({"x": 56, "y": e4g["rows"]["top"], "w": 608, "h": e4g["rows"]["bottom"] - e4g["rows"]["top"]})
        if with_tape:
            rects.append({"x": 140, "y": e4g["tape"]["y"], "w": 440, "h": 46})
        return round(1 - union_area(rects) / safe_area, 4)
    g["e4_listicle1"]["empty_ratio"] = empty_ratio(g["e4_listicle1"], True)
    g["e4_listicle2"]["empty_ratio"] = empty_ratio(g["e4_listicle2"], False)
    # e3 scene: card + tape + sparkles
    e3u = [g["e3"]["card"], {"x": 140, "y": g["e3"]["tape"]["y"], "w": 440, "h": 46}]
    g["e3"]["empty_ratio"] = round(1 - union_area(e3u) / safe_area, 4)
    g["safe_area"] = safe_area

    G[target] = g

# punch windows in master frames
WIN_FRAMES = {"w1_caption": (66, 258), "w2_caption": (651, 750), "w3_tape": (1176, 1310)}
for t, g in G.items():
    for k, p in g["punch"].items():
        p["frames"] = list(WIN_FRAMES[k])

out = {
    "$schema": "volt-geometry-v3",
    "phase": "45-R3",
    "source_of_truth": "scripts/p45/gen_geometry.py (layout JSON + measured face bboxes)",
    "master_frames": 1372,
    "targets": G,
}
with open(f"{P45}/r45/public/volt_geometry.json", "w") as f:
    json.dump(out, f, indent=1)
with open(f"{P45}/repo/layouts/volt_geometry_ig.json", "w") as f:
    json.dump({"ig": G["ig"]}, f, indent=1)
print("wrote volt_geometry.json")
for t, g in G.items():
    print(f"[{t}] chin_target {g['chin_target']} punch w1 s={g['punch']['w1_caption']['scale']} head_out={g['punch']['w1_caption']['head_top_out']} | w2 s={g['punch']['w2_caption']['scale']} head_out={g['punch']['w2_caption']['head_top_out']} | w3 s={g['punch']['w3_tape']['scale']} head_out={g['punch']['w3_tape']['head_top_out']} tape_y={g['w3_tape']['y']}")
    print(f"    e3 card {g['e3']['card']} ratio={g['e3']['card_w_ratio']} tape_y={g['e3']['tape']['y']} empty={g['e3']['empty_ratio']}")
    print(f"    e4-1 empty={g['e4_listicle1']['empty_ratio']} mini={g['e4_listicle1']['mini_card']['crop']} | e4-2 empty={g['e4_listicle2']['empty_ratio']}")
    print(f"    e5 pills: {[ (p['x'],p['y'],p['w'],p['bottom']) for p in g['e5']['pills']]} face_y0={g['e5']['face_box']['y0']}")
