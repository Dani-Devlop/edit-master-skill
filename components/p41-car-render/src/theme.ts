// PHASE 41 - shared design system (proven v37 theme, additive import)
export const W = 720;
export const H = 1280;
export const FPS = 30;

export const popScale = (frame: number, f0: number, dur = 14) => {
  const t = Math.min(Math.max((frame - f0) / dur, 0), 1);
  const overshoot = Math.sin(t * Math.PI * 1.15) * 0.12 * (1 - t * 0.55);
  return t >= 1 ? 1 : 0.72 + 0.28 * t + overshoot;
};
export const popOpacity = (frame: number, f0: number, dur = 8) =>
  Math.min(Math.max((frame - f0) / dur, 0), 1);
export const smootherstep = (t: number) => {
  const x = Math.min(Math.max(t, 0), 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
export const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
export const softShadow = (blur = 36, y = 16, a = 0.45) =>
  `0 ${y}px ${blur}px rgba(0,0,0,${a})`;
