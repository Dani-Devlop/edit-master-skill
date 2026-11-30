#!/usr/bin/env python3
# PHASE 46 BF2 — live speaker cutouts for the two white-grid listicle scenes.
# rembg isnet-general-use + alpha-levels (v43 recipe) + largest-component + hole fill,
# waist-up crop (talking/moving, per-frame — never a still), baked contact shadow via
# PIL alpha_composite (gotcha#2), bottom alpha fade so the figure grounds at the zone edge.
# Output: p46/r46/public/media/cut_l1/f<masterFrame>.png (RGBA) + cutout_meta.json
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from rembg import remove, new_session

P46 = "/home/z/my-project/scripts/p46"
SRC_FRAMES = f"{P46}/src_frames"
OUT = f"{P46}/r46/public/media"

SCENES = {
    # master-frame ranges (SparkleList visible): l1 = f451-651, l2 = f979-1176
    # wide crop (x1=680) keeps the whole lamp shade in frame -> isnet treats it as one
    # background object and drops it; face-guard + largest-component clean the rest.
    "l1": {"src": (385, 585), "master": (451, 651), "crop": (90, 300, 680, 1280), "excludes": []},
    "l2": {"src": (913, 1110), "master": (979, 1176), "crop": (90, 335, 680, 1280), "excludes": []},
}
# alpha-levels (v43 recipe): push near-0 to 0, near-255 to 255, slight gamma mid
LO, HI, GAMMA = 40.0, 200.0, 1.05
FADE_PX = 26          # bottom alpha fade rows
SHADOW_ALPHA = 0.30   # contact shadow peak opacity
SHADOW_BLUR = 9
PAD = 10              # union-bbox padding (also hosts the shadow spread)

def alpha_levels(a):
    a = np.clip((a - LO) / (HI - LO), 0, 1) ** GAMMA
    return (a * 255).astype(np.uint8)

def cv2_connected(mask):
    import cv2
    n, lab, stats, cent = cv2.connectedComponentsWithStats((mask > 10).astype(np.uint8), connectivity=8)
    if n <= 1:
        return mask, 0, None
    # keep component containing the largest area (the person)
    areas = stats[1:, cv2.CC_STAT_AREA]
    keep = 1 + int(np.argmax(areas))
    out = np.where(lab == keep, mask, 0).astype(np.uint8)
    return out, stats[keep, cv2.CC_STAT_AREA], tuple(stats[keep][:4])

def clean_alpha(a8):
    import cv2
    # close small holes, fill interior, keep single figure
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    m = cv2.morphologyEx(a8, cv2.MORPH_CLOSE, k)
    m, area, box = cv2_connected(m)
    if area < 5000:
        return None, None
    # fill internal holes (holes = regions of 0 inside figure): invert, flood from border
    ff = m.copy()
    hgt, wdt = ff.shape
    mask2 = np.zeros((hgt + 2, wdt + 2), np.uint8)
    import cv2 as _c
    _c.floodFill(ff, mask2, (0, 0), 255)
    holes = cv2.bitwise_not(ff)
    m = cv2.bitwise_or(m, holes)
    return m, box

# ---- face-anchored guard: above chin level the silhouette is head/neck only, so any
# matte beyond face x-range is background debris (the lamp shade touches the shoulder
# in these windows and rides the matte). Zero it with a soft ramp; below chin keep all.
_cascade = None
def get_cascade():
    global _cascade
    if _cascade is None:
        import cv2
        _cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    return _cascade

def face_guard(a8, rgb_crop, prev_box, margin=26, ramp=10, excludes=(), crop_off=(0, 0)):
    import cv2
    gray = cv2.cvtColor(rgb_crop, cv2.COLOR_RGB2GRAY)
    faces = get_cascade().detectMultiScale(gray, 1.1, 5, minSize=(140, 140), maxSize=(420, 420))
    h, w = a8.shape
    if len(faces):
        x, y, fw, fh = max(faces, key=lambda f: f[2] * f[3])
        box = (x, y, x + fw, y + fh)
    else:
        box = prev_box  # reuse last good (speaker is near-static between frames)
    m = a8.astype(np.float32)
    if box is not None:
        fx0, fy0, fx1, fy1 = box
        chin = min(h, fy1 + 12)
        keep_l = max(0, fx0 - margin)
        keep_r = min(w, fx1 + margin)
        xs = np.arange(w, dtype=np.float32)
        # soft ramps at both cut lines (ramp px)
        wl = np.clip((xs - (keep_l - ramp)) / ramp, 0, 1)   # 0 outside, 1 inside-left
        wr = np.clip(((keep_r + ramp) - xs) / ramp, 0, 1)   # 1 inside-right, 0 outside
        band = np.minimum(wl, wr)[None, :].repeat(h, axis=0)
        band[chin:, :] = 1.0  # below chin nothing is cut
        m *= band
    # static background exclusions (lamp shade etc): never body in any frame of the window
    if excludes:
        ox, oy = crop_off
        xs = np.arange(w, dtype=np.float32)[None, :]
        ys = np.arange(h, dtype=np.float32)[:, None]
        kill = np.ones((h, w), np.float32)
        for (ex0, ey0, ex1, ey1) in excludes:
            cx0, cy0, cx1, cy1 = ex0 - ox, ey0 - oy, ex1 - ox, ey1 - oy
            gx = np.clip((xs - (cx0 - ramp)) / ramp, 0, 1) * np.clip(((cx1 + ramp) - xs) / ramp, 0, 1)
            gy = np.clip((ys - (cy0 - ramp)) / ramp, 0, 1) * np.clip(((cy1 + ramp) - ys) / ramp, 0, 1)
            kill = np.minimum(kill, 1.0 - gx * gy)
        m *= kill
    return np.clip(m, 0, 255).astype(np.uint8), box

def build_scene(scene, session):
    cfg = SCENES[scene]
    x0, y0, x1, y1 = cfg["crop"]
    s0, s1 = cfg["src"]
    m0, m1 = cfg["master"]
    n = s1 - s0 + 1
    assert n == m1 - m0 + 1, f"{scene}: src {n} vs master {m1-m0+1}"
    outdir = f"{OUT}/cut_{scene}"
    os.makedirs(outdir, exist_ok=True)
    alphad = f"{P46}/alpha_{scene}"
    os.makedirs(alphad, exist_ok=True)

    # pass 1: masks (cache to npy so a crash never redoes rembg)
    cache = f"{alphad}/masks.npy"
    if os.path.exists(cache):
        masks = np.load(cache, mmap_mode="r")
    else:
        masks = []
        for i, sf in enumerate(range(s0, s1 + 1)):
            fp = f"{SRC_FRAMES}/{scene}/f{sf:04d}.png"
            img = Image.open(fp).convert("RGB").crop((x0, y0, x1, y1))
            m = remove(img, session=session, only_mask=True)
            a = alpha_levels(np.array(m))
            masks.append(a.astype(np.uint8))
            if i % 25 == 0:
                print(f"{scene} mask {i+1}/{n}", flush=True)
        masks = np.stack(masks)
        np.save(cache, masks)
    masks = np.asarray(masks)

    # pass 2a: face-guard every mask (kills lamp debris above chin level), then union
    # bbox from GUARDED masks (fixed output canvas -> stable geometry, no lamp inflation)
    guarded_all = np.empty_like(masks)
    fbox = None
    for i, sf in enumerate(range(s0, s1 + 1)):
        rgb = np.array(Image.open(f"{SRC_FRAMES}/{scene}/f{sf:04d}.png").convert("RGB").crop((x0, y0, x1, y1)))
        g, fbox = face_guard(masks[i], rgb, fbox,
                             excludes=tuple(cfg.get("excludes", ())), crop_off=(x0, y0))
        guarded_all[i] = g
        if i % 60 == 0:
            print(f"{scene} guard {i+1}/{n}", flush=True)
    ys, xs = np.where(guarded_all.max(axis=0) > 12)
    if len(ys) == 0:
        raise RuntimeError(f"{scene}: empty mattes")
    bx0 = max(0, xs.min() - PAD); by0 = max(0, ys.min() - PAD)
    bx1 = min(x1 - x0, xs.max() + 1 + PAD); by1 = min(y1 - y0, ys.max() + 1 + PAD)
    cw, ch = bx1 - bx0, by1 - by0

    # pass 2b: per-frame clean + shadow bake (alpha_composite, gotcha#2)
    meta_frames = {}
    for i, sf in enumerate(range(s0, s1 + 1)):
        rgb = np.array(Image.open(f"{SRC_FRAMES}/{scene}/f{sf:04d}.png").convert("RGB").crop((x0, y0, x1, y1)))
        m, box = clean_alpha(guarded_all[i])
        if m is None:
            print(f"WARN {scene} f{sf}: matte too small, use guarded raw", flush=True)
            m = guarded_all[i]
        rgba = np.zeros((ch, cw, 4), np.uint8)
        sub = m[by0:by1, bx0:bx1]
        rgba[..., :3] = rgb[by0:by1, bx0:bx1]
        rgba[..., 3] = sub
        # contact shadow (baked via alpha_composite: shadow layer first, figure over it)
        a = rgba[..., 3].astype(np.float32)
        ys2, xs2 = np.where(a > 40)
        sh = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        if len(ys2) > 200:
            cx = float(xs2.mean()); bot = float(ys2.max())
            ecx, ecy = cx, min(ch - 6, bot - 6)
            erx = max(40.0, (xs2.max() - xs2.min()) * 0.40); ery = 13.0
            d = ImageDraw.Draw(sh)
            d.ellipse([ecx - erx, ecy - ery, ecx + erx, ecy + ery], fill=(20, 20, 16, int(255 * SHADOW_ALPHA)))
            sh = sh.filter(ImageFilter.GaussianBlur(SHADOW_BLUR))
        fig = Image.fromarray(rgba, "RGBA")
        # bottom fade so the waist cut grounds into the zone edge (no hard slice)
        arr = np.array(fig, dtype=np.float32)
        ramp = np.ones(ch, dtype=np.float32)
        ramp[ch - FADE_PX:] = np.linspace(1, 0, FADE_PX)
        arr[..., 3] *= ramp[:, None]
        comp = Image.alpha_composite(sh, Image.fromarray(arr.astype(np.uint8), "RGBA"))
        mf = m0 + i
        comp.save(f"{outdir}/f{mf:04d}.png")
        if len(ys2) > 0:
            meta_frames[str(mf)] = {"alpha_bbox_src": [int(xs2.min() + bx0 + x0), int(ys2.min() + by0 + y0),
                                                       int(xs2.max() + bx0 + x0), int(ys2.max() + by0 + y0)]}
    meta = {
        "scene": scene, "master_range": [int(m0), int(m1)], "src_range": [int(s0), int(s1)],
        "src_crop": [int(x0), int(y0), int(x1), int(y1)],
        "canvas_rect_in_crop": [int(bx0), int(by0), int(bx1), int(by1)],
        "canvas_size": [int(cw), int(ch)], "png_dir": f"media/cut_{scene}", "frames": len(meta_frames),
    }
    print(f"{scene}: canvas {cw}x{ch} -> {outdir}", flush=True)
    return meta

if __name__ == "__main__":
    session = new_session("isnet-general-use")
    metas = {}
    for scene in (sys.argv[1:] or ["l1", "l2"]):
        metas[scene] = build_scene(scene, session)
    json.dump(metas, open(f"{P46}/cutout_meta.json", "w"), indent=1)
    print("CUTOUTS DONE", flush=True)
