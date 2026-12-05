# FORMAT BANK 36 — registration (Phase 60-R4)

Source: owner IG reel rapvilleuk "36 Content Formats to grow your artist brand"
(reel Df28WCGjiJ0; screenshot fallback reference — item 25 illegible in screenshot,
skipped honestly; verify from reel when reachable).

## F-B1 USE WHEN
genre = MV / performance / music reel / artist promo (v36 floor) OR owner requests
by number in Remarks ("format 19"). Bank joins the C5 Murch pool for these genres;
propose top-3 fits per beat as usual.

## F-B2 POST-ONLY formats (implementable from ANY source via Remotion/ffmpeg/rembg)
| # | name | recipe | cost |
|---|------|--------|------|
| 1 | flashing glitch | RGB channel offsets + 2-3f luminance flicker, <3 flashes/sec | low |
| 5 | stutter | 2-4f frame-repeat on beat grid (librosa onset) | low |
| 7 | break the feed | aspect/format break: 9:16 frame with letterboxed fake feed overlay | low |
| 10 | glitch (RGB-split) | block offset + chromatic aberration burst on hits | low |
| 13 | layered clone | matte offsets + opacity stack (rembg matte or luma key) | med |
| 14 | aura farming | soft rim glow (blur+screen blend around matte edge) | med |
| 16 | close-and-far clone | dual matte: scaled-up back layer + full-frame front | med |
| 17 | mirrored performance | h-flip split screen with center seam | low |
| 18 | slo-motion | 0.3-0.5x ramp on beat, video+audio together | low |
| 19 | clone | rembg matte dual comp (two positions of same subject) | med |
| 20 | montage performance | timed-cut grid (2x2) snapped to beat | med |
| 21 | angle switch | multi-cam cut on beat (needs >=2 angles or punch-in stand-in) | low |
| 22 | reflection | v-flip fade under subject (transform + gradient mask) | low |
| 26 | spray silhouette | spray-paint reveal of matte (noise mask wipe) | med |
| 27 | collision | clones meet center + impact shake (translate jitter 3f) | med |
| 29 | sliced performance | horizontal slice offsets (3-4 bands, staggered x) | low |
| 30 | big-and-small clone | matte dual comp, one 1.4x, one 0.6x, depth shadow | med |
| 32 | fisheye | lens distortion (Remotion transform approx or ffmpeg lensfun) | low |
| 33 | silhouette | luma-crush + rim light pass | low |
| 36 | back-and-forth | A/B ping-pong on beat (needs 2 positions/angles) | low |

## F-B3 SOURCE-DEPENDENT (need specific shots; check T0 inventory; if absent ->
propose as owner SHOOT-LIST, NEVER fake): 2 timelapse · 3 picture frame · 4
performance grid · 6 bird's eye · 8 through the body · 9 prank list into song ·
11 headless · 12 inside the head · 15 dual iPhone · 23 iPhone mouth · 24 phone on
train · 25 [illegible in screenshot — verify/skip] · 28 through window · 31 gadget
MV · 34 storytelling silhouette · 35 hanging mic.

## F-B4 SAFETY
flashing/strobe (1, 10) capped <3 flashes/sec (photosensitivity); never full-frame
white; warn owner in report when used. Assert runs on every master (p60_assert.py
pattern: max large-luma-diff count per 1s window < 3).

## F-B5 MUSIC SYNC
stutter / slo-mo / angle-switch / collision / back-and-forth snap to the beat grid
(librosa tempo+onsets); log BPM + hit frames in music_manifest.

## F-B6 REGISTER
this file (docs/FORMAT_BANK_36.md); GENRE_INDEX mv/performance row +=
"format bank 36 (propose 3 fits per beat)". Registered 2026-12-05 (Phase 60-R3
push; staged at Phase 60-R4 while the GH token was dead 401).
