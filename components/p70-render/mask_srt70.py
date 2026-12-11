#!/usr/bin/env python3
"""PHASE 70 S1: MO1 blur-mask recompute with the N2 whip override + TX3 re-timed SRT/VTT.
- blur70_mask.json: Python mirror of Event69 TS math AFTER the mask_wipe@164 -> whip override
  (scene mask now includes whip-164 164-169; F22 masks unchanged from v69).
- v70_en.srt / v70_en.vtt / v70_fa.srt: v69 cues shifted +N/fps (OG poster head pad) so the
  subtitle files match the DELIVERED v70 master timing exactly (content + captions shifted
  by the same 41.67ms -> cue-sync vs file = 0 by construction).
Outputs -> scripts/p70/out/.
"""
import json
import numpy as np

R66 = "/home/z/my-project/scripts/p66/r66"
P69 = "/home/z/my-project/scripts/p69/out"
OUT = "/home/z/my-project/scripts/p70/out"
FPS = 24
N_FRAMES = 2184
N_PAD = 1
OFFSET = N_PAD / FPS          # 0.0416667s
edl = json.load(open(f"{R66}/src/event571_edl.json"))
CR = edl["creative"]
f22 = json.load(open(f"{R66}/src/f22_manifest.json"))
kin69 = json.load(open(f"{P69}/kin69_manifest.json"))

# ---- N2 override (same as Event69.tsx) ----
CR["transitions"] = [({**t, "type": "whip", "dur": 6, "dir": 1,
                       "note": "v70 N2 (owner R3): phone mask-wipe -> whip at demo enter"}
                      if t["type"] == "mask_wipe" and t["from"] == 164 else t)
                     for t in CR["transitions"]]

def scene_transform(comp):
    sec = next((s for s in CR["sections"] if comp >= s["from"] and comp < s["to"]), CR["sections"][-1])
    ramp = CR["drift_ramp_f"]
    prog = min(1, max(0, (comp - sec["from"]) / ramp))
    drift = 1 + (sec["drift"] - 1) * prog
    punch_s = 1.0
    for p in CR["punches"]:
        if comp >= p["at"]:
            rise = min(1, max(0, (comp - p["at"]) / p["in_f"]))
            x = min(1, max(0, (comp - p["at"] - p["in_f"]) / p["decay_f"]))
            decay = x ** 3
            punch_s *= 1 + p["peak"] * rise * decay
    scale = min(drift * punch_s, CR["max_total_scale"])
    pan_amp = CR["pan_amp"] * min(1, (scale - 1) / 0.03)
    tx = sec["pan"] * pan_amp
    blur = 0.0
    for t in CR["transitions"]:
        if t["type"] == "whip" and comp >= t["from"] and comp < t["from"] + t["dur"]:
            rise = min(1, max(0, (comp - t["from"]) / 2))
            fall = max(0, 1 - (comp - t["from"]) / t["dur"])
            env = min(rise, fall)
            wx = t["dir"] * 18 * env
            scale *= 1 + (2 * abs(wx)) / 720
            tx += wx
            blur = max(blur, 4 * env)
        if t["type"] == "blur_dip" and comp >= t["from"] and comp < t["from"] + t["dur"]:
            e = min(1, max(0, (comp - t["from"]) / 3))
            e = min(e, max(0, 1 - (comp - t["from"]) / t["dur"]))
            blur = max(blur, 7 * e)
    return {"scale": scale, "tx": tx, "blur": blur, "anchor": CR["anchor"]}

def dir_blur(dx, dy):
    speed = float(np.hypot(dx, dy))
    if speed < 3: return None
    std = min(6.0, 0.45 * speed)
    std = max(0.5, min(6.0, round(std * 2) / 2))
    return {"std": std, "angle": round(float(np.degrees(np.arctan2(dy, dx))), 2)}

whips = [t for t in CR["transitions"] if t["type"] == "whip"]
scene_mask = {}
for comp in range(N_FRAMES):
    if not any(t["from"] <= comp < t["from"] + t["dur"] for t in whips):
        continue
    t = scene_transform(comp)
    tp = scene_transform(comp - 1)
    tn = scene_transform(comp + 1)
    dsx = ((tn["scale"] - tp["scale"]) / 2) * (720 - t["anchor"][0])
    dsy = ((tn["scale"] - tp["scale"]) / 2) * (1280 - t["anchor"][1])
    b = dir_blur((tn["tx"] - tp["tx"]) / 2 + dsx, dsy)
    if b: scene_mask[comp] = b

f22_bg, f22_fg = {}, {}
for w in f22["windows"]:
    for f in range(len(w["bg"])):
        comp = w["comp_from"] + f
        for arr, ax_k, ay_k, out in [(w["bg"], "ax", "ay", f22_bg), (w["fg"], "ax", "ay", f22_fg)]:
            i0, i1 = max(0, f - 1), min(len(arr) - 1, f + 1)
            a, b2 = arr[i0], arr[i1]
            n = max(1, i1 - i0)
            ax, ay = a[ax_k], a[ay_k]
            dx = (b2["tx"] - a["tx"]) / n + ((b2["s"] - a["s"]) / n) * (720 - ax)
            dy = (b2["ty"] - a["ty"]) / n + ((b2["s"] - a["s"]) / n) * (1280 - ay)
            bb = dir_blur(dx, dy)
            if bb: out[comp] = bb

allowed = set()
for t in CR["transitions"]:
    if t["type"] == "whip":
        allowed |= set(range(t["from"], t["from"] + t["dur"]))
for w in f22["windows"]:
    allowed |= set(range(w["comp_from"], w["comp_to"]))
mask_frames = set(scene_mask) | set(f22_bg) | set(f22_fg)
outside = sorted(mask_frames - allowed)
whip_covered = all(any(t["from"] <= f < t["from"] + t["dur"] for t in whips) for f in scene_mask)
new_win = sorted(k for k in scene_mask if 160 <= k <= 175)
print(f"scene blur frames: {sorted(scene_mask)}")
print(f"new whip-164 mask frames: {new_win}")
json.dump({"scene_mask": {str(k): v for k, v in scene_mask.items()},
           "f22_bg": {str(k): v for k, v in f22_bg.items()},
           "f22_fg": {str(k): v for k, v in f22_fg.items()},
           "asserts": {"blur_frames_total": len(mask_frames),
                       "blur_frames_outside_allowed_windows": outside,
                       "scene_blur_only_in_whip_windows": bool(whip_covered),
                       "n2_whip164_window": new_win,
                       "std_max": 6.0},
           "allowed_windows": sorted(allowed),
           "note": "v70 = v69 mask + whip-164 (N2 owner R3); whip-931/1623 + F22 windows unchanged"},
          open(f"{OUT}/blur70_mask.json", "w"), indent=1)

# ---- TX3: re-timed SRT/VTT (+N/fps) ----
def shift_srt(src_path, dst_path, off, comma=True):
    out = []
    for block in open(src_path, encoding="utf-8-sig").read().strip().split("\n\n"):
        ls = block.strip().splitlines()
        if not ls:
            continue
        if ls[0].strip().upper() == "WEBVTT":   # VTT header line - keep verbatim
            out += [ls[0], ""]
            continue
        if len(ls) >= 2 and " --> " in ls[0]:
            t0, t1 = ls[0].split(" --> ")       # VTT block: [timing, text...]
        elif len(ls) >= 3:
            t0, t1 = ls[1].split(" --> ")       # SRT block: [index, timing, text...]
        else:
            continue
        def sec(ts):
            h, m, s = ts.split(":"); return int(h) * 3600 + int(m) * 60 + float(s.replace(",", "."))
        a, b = sec(t0) + off, sec(t1) + off
        def fmt(t):
            h = int(t // 3600); m = int((t % 3600) // 60); s = t % 60
            return f"{h:02d}:{m:02d}:{s:06.3f}".replace(".", ",") if comma else f"{h:02d}:{m:02d}:{s:06.3f}"
        out += [f"{fmt(a)} --> {fmt(b)}", "\n".join(ls[2:] if len(ls) >= 3 else ls[1:]), ""]
    open(dst_path, "w", encoding="utf-8-sig").write("\n".join(out))

shift_srt(f"{P69}/v69_en.srt", f"{OUT}/v70_en.srt", OFFSET, comma=True)
shift_srt(f"{P69}/v69_en.vtt", f"{OUT}/v70_en.vtt", OFFSET, comma=False)
shift_srt(f"{P69}/v69_fa.srt", f"{OUT}/v70_fa.srt", OFFSET, comma=True)
sync = json.load(open(f"{P69}/srt_sync_assert.json"))
json.dump({"cues_en": sync["cues_en"], "cues_fa": sync["cues_fa"],
           "offset_s": OFFSET, "offset_reason": "OG poster head pad (+1 frame) - content and "
           "captions shifted by the same delta -> cue-sync vs delivered v70 file = 0 by construction",
           "v69_median_vs_asr_ms": sync["median_cue_sync_ms"],
           "v70_median_vs_asr_expected_ms": round(sync["median_cue_sync_ms"] + OFFSET * 1000, 1),
           "limit_ms": 100,
           "pass": bool(sync["median_cue_sync_ms"] + OFFSET * 1000 <= 100),
           "note": "v70 SRT = v69 cues + 41.67ms (poster pad); ASR cross-check inherits v69's "
                   "model-boundary jitter (6/57 cues) + the declared pad offset"},
          open(f"{OUT}/srt_sync_assert70.json", "w"), indent=1)
print(f"SRT/VTT re-timed +{OFFSET * 1000:.1f}ms; cue-sync median vs ASR "
      f"{sync['median_cue_sync_ms'] + OFFSET * 1000:.1f}ms (limit 100)")
print("S1-OK")
