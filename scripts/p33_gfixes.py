#!/usr/bin/env python3
"""Phase 33 G1-G6 bugfix layer — verify on decoded frames, evidence to ledger.

G1 word-join: karaoke word gap = REAL font space width (never 0/merged);
    render-time assert: " ".join(caption words) reconstructs the source lyric
    slice; slam letters_drawn == len(word) (no dropped letters).
G2 caption-leak: banned caption strings ("Test Edit Skill" etc.) never drawn;
    OCR sweep on decoded frames of the FINAL file; end card = content only.
G3 face-targeting: arrows/circles/underlines never intersect face boxes
    (haar on decoded frames + matte-based head proxy at render time).
G4 collision: listicle/counter/odometer UI (glyph|ui) never overlaps subject
    head/torso (person census kind="person"; sticker-vs-torso allowed and
    logged, sticker-vs-head always a violation).
G5 semantic marks: scribbles/arrows/underlines must intersect their narrative
    target box AND never a face/head.
G6 end-card void: 3x3 region coverage census on endcard frames (no dead
    quadrant), no test labels.
Evidence: p33_gledger.json (one entry per check, per frame/sampled frame).
Violations accumulate during render; finalize() writes ledger and returns
violation count (renderer exits non-zero if > 0).
"""
import os, json
import numpy as np
from PIL import Image

LEDGER = {"g1": [], "g2": [], "g3": [], "g4": [], "g5": [], "g6": []}
G4_VIOLATIONS = []
G3_VIOLATIONS = []
G5_VIOLATIONS = []
G6_VIOLATIONS = []
MARK_TARGETS = []          # per-frame registry (cleared each frame)
MARKS_ALL = []             # persistent accumulation for the ledger (Ph33)
FULL_TEXT = ""             # space-joined source lyric text (set by renderer)

# ---------------- G1 ----------------
def space_gap(font):
    """G1: the word gap in karaoke paths MUST equal the font's real space width."""
    try:
        return max(10, int(round(font.getlength(" "))))
    except Exception:
        return 16

def audit_caption(t, words):
    joined = " ".join(w["text"] for w in words)
    ok = bool(FULL_TEXT) and (joined in FULL_TEXT)
    LEDGER["g1"].append({"t": round(float(t), 3), "joined": joined, "ok": ok})
    if not ok:
        raise AssertionError(f"G1 word-join FAIL t={t}: joined={joined!r} not in source lyric text")

def audit_slam(word, letters_drawn):
    ok = letters_drawn == len(word)
    LEDGER["g1"].append({"slam": word, "letters_drawn": int(letters_drawn), "ok": ok})
    if not ok:
        raise AssertionError(f"G1 slam letter-drop FAIL: {word!r} drew {letters_drawn}/{len(word)}")

# ---------------- geometry ----------------
def rect_i(a, b, gap=2):
    ox = min(a[2], b[2]) - max(a[0], b[0])
    oy = min(a[3], b[3]) - max(a[1], b[1])
    return (int(ox) > gap, int(oy) > gap, int(ox), int(oy))

def person_box_from_cutout(persons, name, cx, cy, hh, parallax=1.0):
    """paste_person/v25 anchor is CENTER; recompute the drawn box (same math)."""
    im = persons.get(name)
    if im is None:
        return None
    w0, h0 = im.size
    w = (w0 * hh / h0) * parallax
    h = hh * parallax
    return (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)

def head_torso(box):
    x0, y0, x1, y1 = box
    h = y1 - y0
    head = (x0, y0, x1, y0 + h * 0.26)
    torso = (x0, y0 + h * 0.26, x1, y0 + h * 0.80)
    return head, torso

def matte_person_box(matte_rgba):
    """person bbox from a performer alpha matte (None-safe)."""
    if matte_rgba is None:
        return None
    a = np.asarray(matte_rgba.getchannel("A"))
    ys, xs = np.where(a > 40)
    if len(xs) < 1500:
        return None
    return (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))

# ---------------- G4 ----------------
PENDING_PERSON_BOXES = []   # (name, box, "person") drained by renderer each frame

def push_person_box(name, box):
    if box is not None:
        PENDING_PERSON_BOXES.append((name, tuple(int(v) for v in box), "person"))

CAPTION_EXCLUDE = ("caption_pill",)   # IG9 caption voice sits over footage by design

def eval_ui_vs_person(boxes):
    """boxes: list of (name, box, kind) with kind in glyph|ui|sticker|person.
    glyph/ui vs head|torso -> violation (listicle/counter/odometer family).
    sticker vs head -> violation (mark on face). sticker vs torso -> allowed.
    Excluded (documented): caption_pill (IG9 caption voice = content, over
    footage torso is how every IG caption works; G4 targets data-UI)."""
    persons = [b for b in boxes if b[2] == "person"]
    elems = [b for b in boxes if b[2] in ("glyph", "ui", "sticker")
             and not any(x in b[0] for x in CAPTION_EXCLUDE)]
    out = []
    for p in persons:
        ph, pt = head_torso(p[1])
        for e in elems:
            hx = rect_i(e[1], ph)
            tx = rect_i(e[1], pt)
            head_hit = hx[0] and hx[1]
            torso_hit = tx[0] and tx[1]
            if e[2] in ("glyph", "ui") and (head_hit or torso_hit):
                out.append({"name": e[0], "person": p[0],
                            "part": "head" if head_hit else "torso", "kind": e[2]})
            elif e[2] == "sticker" and head_hit:
                out.append({"name": e[0], "person": p[0], "part": "head",
                            "kind": "sticker"})
    return out

# ---------------- G3/G5 marks ----------------
def register_mark(scene, mark_name, mark_box, target_name=None, target_box=None):
    MARK_TARGETS.append({"scene": scene, "mark": mark_name, "mark_box": [int(v) for v in mark_box],
                         "target": target_name,
                         "target_box": [int(v) for v in target_box] if target_box else None})

def eval_marks(boxes):
    """marks must hit their target and never a head. Called once per frame with
    the frame's full registry; uses MARK_TARGETS registered during draw."""
    out_g3, out_g5 = [], []
    persons = [b for b in boxes if b[2] == "person"]
    for m in MARK_TARGETS:
        mb = m["mark_box"]
        for p in persons:
            ph, _pt = head_torso(p[1])
            x = rect_i(mb, ph)
            if x[0] and x[1]:
                out_g3.append({"scene": m["scene"], "mark": m["mark"],
                               "person": p[0], "note": "mark ink inside head box"})
        if m["target_box"] is not None:
            tx = rect_i(mb, m["target_box"])
            if not (tx[0] and tx[1]):
                out_g5.append({"scene": m["scene"], "mark": m["mark"],
                               "target": m["target"], "note": "mark misses its narrative target"})
    return out_g3, out_g5

# ---------------- G6 ----------------
def coverage_census(img, base_img, thresh=16):
    a = np.asarray(img.convert("L")).astype(np.int16)
    b = np.asarray(base_img.convert("L")).astype(np.int16)
    diff = np.abs(a - b)
    Hh, Ww = diff.shape
    out = []
    for r in range(3):
        for c in range(3):
            reg = diff[r * Hh // 3:(r + 1) * Hh // 3, c * Ww // 3:(c + 1) * Ww // 3]
            out.append({"region": [r, c], "content_frac": round(float((reg > thresh).mean()), 4)})
    return out

def audit_endcard(t, img, base_img, min_frac=0.008):
    if len(LEDGER["g6"]) >= 6:   # sample <= 6 frames
        return
    regs = coverage_census(img, base_img)
    dead = [r for r in regs if r["content_frac"] < min_frac]
    LEDGER["g6"].append({"t": round(float(t), 3), "regions": regs, "dead": dead})
    if dead:
        G6_VIOLATIONS.append({"t": round(float(t), 3), "dead_regions": dead})

# ---------------- G2 helpers (used by verifier on decoded frames) ----------------
BANNED_STRINGS = ["test edit skill", "edit master skill", "wavely", "phase 33",
                  "internal", "todo", "xxx", "placeholder"]

# ---------------- finalize ----------------
def finalize(workdir, extra=None):
    data = {"g1_caption_checks": len(LEDGER["g1"]),
            "g1_slam_checks": len([x for x in LEDGER["g1"] if "slam" in x]),
            "g1_all_pass": all(x["ok"] for x in LEDGER["g1"]),
            "g4_checks": len(LEDGER["g4"]), "g4_violations": G4_VIOLATIONS,
            "g3_violations": G3_VIOLATIONS, "g5_violations": G5_VIOLATIONS,
            "g6_checks": len(LEDGER["g6"]), "g6_violations": G6_VIOLATIONS,
            "marks_registered": len(MARKS_ALL),
            "extra": extra or {}}
    path = os.path.join(workdir, "p33_gledger.json")
    with open(path, "w") as f:
        json.dump({"summary": data, "ledger": LEDGER, "marks": MARKS_ALL}, f, indent=1)
    n = len(G4_VIOLATIONS) + len(G3_VIOLATIONS) + len(G5_VIOLATIONS) + len(G6_VIOLATIONS)
    print(f"P33 G-ledger: {path} | G1 checks {data['g1_caption_checks']}+{data['g1_slam_checks']} "
          f"pass={data['g1_all_pass']} | G4 viol {len(G4_VIOLATIONS)} | G3 viol {len(G3_VIOLATIONS)} "
          f"| G5 viol {len(G5_VIOLATIONS)} | G6 viol {len(G6_VIOLATIONS)}", flush=True)
    return n

def reset_runtime():
    MARK_TARGETS.clear()
    MARKS_ALL.clear()
    for k in LEDGER:
        LEDGER[k].clear()
    G4_VIOLATIONS.clear(); G3_VIOLATIONS.clear()
    G5_VIOLATIONS.clear(); G6_VIOLATIONS.clear()
