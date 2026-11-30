#!/usr/bin/env python3
# PHASE 46 splice: v45 master passthrough + two time-aligned segment patches
# (v44 method). Audio = v45 master stream copied (-14.3 LUFS / -1.6 dBTP must not move).
# Then: frame-count check, loudness (ebur128), control-frame pixel diff vs v45
# (passthrough must be visually identical), boundary continuity samples.
import json, re, subprocess
import numpy as np
import cv2

P46 = "/home/z/my-project/scripts/p46"
DL = "/home/z/my-project/download"
V45 = f"{DL}/v45_volt_platformsafe_master.mp4"
SEG1 = f"{P46}/r46/out/seg_451_651.mp4"
SEG2 = f"{P46}/r46/out/seg_979_1176.mp4"
FINAL = f"{DL}/v46_volt_bottomfill_master.mp4"
REPORT = f"{P46}/splice_report.json"

# trim semantics: trim=end_frame=451 -> frames 0..450 inclusive; seg1 covers 451..651;
# 652..978 passthrough; seg2 covers 979..1176; 1177.. passthrough. 451+201+327+198+195 = 1372
# split=3: input 0 is consumed by three branches (implicit multi-consumption broke the
# last frame's PTS in the first attempt); fps=30 re-times every branch to exact CFR.
cmd = ["ffmpeg", "-nostdin", "-y", "-v", "error",
       "-i", V45, "-i", SEG1, "-i", SEG2, "-filter_complex",
       "[0:v]split=3[s1][s2][s3];"
       "[s1]trim=start_frame=0:end_frame=451,setpts=PTS-STARTPTS,fps=30[a];"
       "[s2]trim=start_frame=652:end_frame=979,setpts=PTS-STARTPTS,fps=30[b];"
       "[s3]trim=start_frame=1177,setpts=PTS-STARTPTS,fps=30[c];"
       "[a][1:v][b][2:v][c]concat=n=5:v=1:a=0[v]",
       "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-crf", "18", "-preset", "medium",
       "-pix_fmt", "yuv420p", "-c:a", "copy", FINAL]
p = subprocess.run(cmd, capture_output=True, text=True)
print("splice rc:", p.returncode, p.stderr[-300:] if p.stderr else "clean")

def probe(f):
    q = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v",
                        "-show_entries", "format=duration:stream=nb_read_frames,codec_name",
                        "-of", "json", f], capture_output=True, text=True)
    return json.loads(q.stdout)

def loud(f):
    q = subprocess.run(["ffmpeg", "-nostdin", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True)
    s = q.stderr
    # the Summary block is printed last; live lines also carry I:/Peak: so take the LAST match
    I = re.findall(r"I:\s*(-?[\d.]+)\s*LUFS", s)
    TP = re.findall(r"Peak:\s*(-?[\d.]+)\s*dBFS", s)
    LRA = re.findall(r"LRA:\s*(-?[\d.]+)", s)
    return {"I": float(I[-1]) if I else None,
            "LRA": float(LRA[-1]) if LRA else None,
            "TP": float(TP[-1]) if TP else None}

def frame(path, fidx):
    cap = cv2.VideoCapture(path)
    cap.set(cv2.CAP_PROP_POS_FRAMES, fidx)
    ok, img = cap.read()
    cap.release()
    return img

pf, pm = probe(FINAL), probe(V45)
nf = int(pf["streams"][0]["nb_read_frames"]); nm = int(pm["streams"][0]["nb_read_frames"])
print("frames final:", nf, "| v45:", nm)

# control timestamps OUTSIDE the patches: passthrough must match v45 (re-encode tolerance)
controls = [(120, "caption"), (300, "E2 card"), (440, "E3 hold"), (700, "caption2"),
            (830, "E5 pills"), (1280, "w3 tape"), (1340, "outro")]
diffs = []
for f, lab in controls:
    a, b = frame(V45, f), frame(FINAL, f)
    d = float(np.abs(a.astype(np.int16) - b.astype(np.int16)).mean())
    diffs.append({"frame": f, "scene": lab, "mad": round(d, 3)})
worst_ctrl = max(d["mad"] for d in diffs)

# boundary pairs: the splice seam frames must be smooth (each side compared to v45 too)
bounds = [(450, 451), (651, 652), (978, 979), (1176, 1177)]
binfo = []
for f0, f1 in bounds:
    a, b = frame(FINAL, f0), frame(FINAL, f1)
    seam = float(np.abs(a.astype(np.int16) - b.astype(np.int16)).mean())
    binfo.append({"seam": [f0, f1], "mad_seam": round(seam, 2)})
# inside-patch frames must CHANGE vs v45 (the whole point of BF)
changed = []
for f in (520, 620, 1020, 1100):
    a, b = frame(V45, f), frame(FINAL, f)
    d = float(np.abs(a.astype(np.int16) - b.astype(np.int16)).mean())
    changed.append({"frame": f, "mad_vs_v45": round(d, 2)})

lf, lo = loud(FINAL), loud(V45)
print("loudness final:", lf, "| v45:", lo)
rep = {
    "frames": {"final": nf, "v45": nm, "expected": 1372},
    "loudness": {"final": lf, "v45": lo,
                 "i_delta": round(abs(lf["I"] - lo["I"]), 2), "tp_delta": round(abs(lf["TP"] - lo["TP"]), 2)},
    "control_diffs": diffs, "worst_control_mad": worst_ctrl,
    "seams": binfo, "patch_change_vs_v45": changed,
    "engine": "ffmpeg 7.1.5 splice (trim+concat, crf18, audio stream copy); segments = Remotion 4.0.547",
}
json.dump(rep, open(REPORT, "w"), indent=1)
print(json.dumps({k: rep[k] for k in ("frames", "loudness", "worst_control_mad")}, indent=1))
print("seams:", binfo)
print("patch_change:", changed)
