#!/usr/bin/env python3
"""Phase 34 helpers surface — components/adopted/histmap/helpers.py.

Phase 34 (INSTALL MCPs + ADOPT historical-map) requires a single import
surface exposing the adopted historical-map-animation helpers used by the
v26c pipeline. Every helper is ALREADY implemented in histmap_kit.py
(adopted Phase 32 F4); this module re-exports them under the Phase-34
names, adds the canvas-mapping camera helper, and documents the family
F12 contract + license. Import from here in new render scripts:

    from components.adopted.histmap.helpers import (...)

Family F12 (per Phase-34 spec): relief-map plates + 2.5D diorama grammar
+ chroma sprites (HSV mask + spill suppression) + physical props (chains,
planks, barrels, crates, banners, flames). ZERO neon route lines — every
march/route is drawn as physical in-world elements, never glowing lines.

License-log: see README.md next to this file (owner-supplied skill.md,
provenance table). Repo code is MIT; adopted kit stays reference-use
under the owner's direct instruction until upstream license identified.
"""
from .histmap_kit import (  # noqa: F401
    SR,
    smoothstep,
    smootherstep,
    spring_pop,                  # 0.0 -> 1.16 -> 0.96 -> 1.0 overshoot pop
    parabolic_hop,               # smootherstep arc hop between two points
    extract_green_screen_sprite, # HSV chroma mask + spill suppression
    draw_flame_cluster,          # alpha_composite patch, NEVER direct RGBA draw
    draw_stick_arm,              # stick-arm angles clamped to -45..-68 deg
    draw_lower_third,            # textbbox auto-fit, 34pt -> 28pt when tw > W-56
    OneShotFoley,                # sparse one-shot foley, gain 0.20-0.28 under 0dB
    FFmpegPipe,                  # clean pipe shutdown: stdin.close+stderr.read+wait
    KeyframeQA,                  # mandatory 5-7 keyframe QA pass
)

__all__ = [
    "SR", "smoothstep", "smootherstep", "spring_pop", "parabolic_hop",
    "extract_green_screen_sprite", "draw_flame_cluster", "draw_stick_arm",
    "draw_lower_third", "OneShotFoley", "FFmpegPipe", "KeyframeQA",
    "camera_smootherstep",
]


def camera_smootherstep(t, t0, t1, src=(900, 1600), dst=(720, 1280)):
    """Smootherstep camera mapping (Phase-34 helper): progress 0..1 across
    [t0, t1] via smootherstep (C2-continuous), scaled for a 900x1600 source
    composition landing on a 720x1280 canvas. Returns (scale, dx, dy) where
    scale drives the zoom push-in and (dx, dy) the drift in canvas px."""
    u = 0.0 if t1 <= t0 else min(1.0, max(0.0, (t - t0) / (t1 - t0)))
    e = smootherstep(u)
    scale = 1.0 + 0.08 * e                      # subtle push-in, never > 1.08
    dx = (src[0] - dst[0]) * 0.04 * (e - 0.5)   # drift toward shared center
    dy = (src[1] - dst[1]) * 0.04 * (e - 0.5)
    return scale, dx, dy
