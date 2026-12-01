// PHASE 43 - ref vocabulary ported from proven p39 refkit (code snippets into Remotion)
// + F15 sparkle bullet + halftone grid (new primitives, additive).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, popScale, popOpacity, smootherstep, clamp } from "./theme45";

// deterministic pseudo-random (no Math.random in render)
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// scramble-decode: letters resolve left->right, <=0.4s (12f @30fps), clean held frames
export const ScrambleText: React.FC<{
  text: string; f0: number; dur?: number; style?: React.CSSProperties;
}> = ({ text, f0, dur = 12, style }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const chars = "!<>-_\\/[]{}=+*^?#";
  const out = smootherstep((f - f0) / dur);
  const resolved = Math.floor(out * text.length);
  const s = text.split("").map((c, i) => {
    if (c === " ") return " ";
    if (i < resolved) return c;
    return chars[Math.floor(rnd(i * 7.3 + f * 1.7) * chars.length)];
  }).join("");
  return <span style={{ ...style, whiteSpace: "pre" }}>{s}</span>;
};

// highlighter tape behind text (tilt, slides in)
export const Tape: React.FC<{ f0: number; color?: string; h?: number; children: React.ReactNode;
  tilt?: number; style?: React.CSSProperties; textColor?: string }> =
({ f0, color = "#D8F34A", h = 46, tilt = -2, children, style, textColor }) => {
  const f = useCurrentFrame();
  const w = smootherstep((f - f0) / 12);
  if (f < f0) return null;
  return (
    <span style={{
      position: "relative", display: "inline-block", transform: `rotate(${tilt}deg)`, ...style,
    }}>
      <span style={{
        position: "absolute", left: -10, right: -10 + (1 - w) * 100, top: "8%", height: h,
        background: color, opacity: 0.85, borderRadius: 4, zIndex: 0,
      }} />
      <span style={{ position: "relative", zIndex: 1, color: textColor }}>{children}</span>
    </span>
  );
};

// pixel confetti drift/burst (volt family) — x0/xMax added PHASE 45 (safe-column bounds)
export const PixelConfetti: React.FC<{ f0: number; color: string; n?: number; yMax?: number; y0?: number; burst?: boolean; x0?: number; xMax?: number }> =
({ f0, color, n = 14, yMax = 760, y0 = 120, burst, x0 = 0, xMax = undefined }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const t = f - f0;
  const XM = xMax ?? W;
  const dots = Array.from({ length: n }, (_, i) => {
    const sx = x0 + rnd(i * 3.1 + f0) * (XM - x0);
    const sy0 = y0 + rnd(i * 7.7 + f0) * Math.max(yMax - y0 - 40, 60);
    const drift = burst ? (rnd(i * 5.3) - 0.5) * Math.min(t * 9, 130) : Math.sin(f * 0.05 + i) * 14;
    const fall = burst ? 0 : t * (0.6 + rnd(i * 9.1) * 1.1);
    const size = 5 + Math.floor(rnd(i * 2.7) * 8);
    const a = burst ? clamp(1 - t / 26, 0, 1) * 0.9 : clamp(1 - t / 110, 0, 1) * 0.8;
    return { x: sx + drift, y: sy0 + fall, size, a, ph: rnd(i * 4.9) };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {dots.map((d, i) => (
        <div key={i} style={{
          position: "absolute", left: d.x, top: d.y, width: d.size, height: d.size,
          background: color, opacity: d.a, borderRadius: 2,
          transform: `rotate(${f * (0.5 + d.ph) + i * 30}deg)`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

// F15 sparkle: 4-point star bullet (new primitive for the volt personal-brand family)
export const Sparkle: React.FC<{ f0: number; size?: number; color?: string; x: number; y: number }> =
({ f0, size = 30, color = "#151515", x, y }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const s = popScale(f, f0, 10);
  const spin = f * 0.6;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      style={{ position: "absolute", left: x, top: y, transform: `scale(${s}) rotate(${spin}deg)` }}>
      <path d="M12 1 C13.2 7.2 16.8 10.8 23 12 C16.8 13.2 13.2 16.8 12 23 C10.8 16.8 7.2 13.2 1 12 C7.2 10.8 10.8 7.2 12 1 Z"
        fill={color} />
    </svg>
  );
};

// F15 halftone volt dot-grid overlay (fades in, sits over blurred footage)
export const HalftoneGrid: React.FC<{ f0: number; color?: string; opacity?: number; size?: number }> =
({ f0, color = "#D8F34A", opacity = 0.16, size = 14 }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const o = opacity * popOpacity(f, f0, 14);
  return (
    <AbsoluteFill style={{
      pointerEvents: "none", opacity: o,
      backgroundImage: `radial-gradient(circle, ${color} 1.3px, transparent 1.4px)`,
      backgroundSize: `${size}px ${size}px`,
    }} />
  );
};

// off-white grid canvas (F15 white world backdrop)
export const GridCanvas: React.FC<{ line?: string; step?: number }> = ({ line = "rgba(21,21,21,0.07)", step = 36 }) => (
  <AbsoluteFill style={{
    background: "#F4F1E9",
    backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
    backgroundSize: `${step}px ${step}px`,
  }} />
);
