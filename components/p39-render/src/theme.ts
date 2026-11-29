// PHASE 37 - EKKO CAST talking-head edit - design system
// Palette: natural footage + ONE brand accent (EKKO red #E00000). No B&W forced.
import { staticFile } from "remotion";

export const W = 720;
export const H = 1280;
export const FPS = 30;
export const ACCENT = "#E00000";
export const INK = "#FFFFFF";
export const DIM = "rgba(255,255,255,0.62)";
export const CARD = "rgba(10,10,10,0.88)";

export const INTER = "Inter";
export const PLAYFAIR = "Playfair Display";
export const ARCHIVO = "Archivo Black";
export const MONTSERRAT = "Montserrat";

const staticFont = (f: string) => staticFile(`fonts/${f}`);

export const FONT_FACES = `
  @font-face { font-family: 'Inter'; src: url('${staticFont("Inter.ttf")}'); font-weight: 100 900; }
  @font-face { font-family: 'Montserrat'; src: url('${staticFont("Montserrat.ttf")}'); font-weight: 100 900; }
  @font-face { font-family: 'Playfair Display'; src: url('${staticFont("PlayfairItalic.ttf")}'); font-weight: 400 900; font-style: italic; }
  @font-face { font-family: 'Archivo Black'; src: url('${staticFont("ArchivoBlack.ttf")}'); font-weight: 400; }
`;

// histmap-derived helpers: spring_pop / parabolic_hop / smootherstep
export const popScale = (frame: number, f0: number, dur = 14) => {
  const t = Math.min(Math.max((frame - f0) / dur, 0), 1);
  const overshoot = Math.sin(t * Math.PI * 1.15) * 0.12 * (1 - t * 0.55);
  return t >= 1 ? 1 : 0.72 + 0.28 * t + overshoot;
};
export const popOpacity = (frame: number, f0: number, dur = 8) =>
  Math.min(Math.max((frame - f0) / dur, 0), 1);
export const parabolicHop = (frame: number, f0: number, dur = 18) => {
  const t = Math.min(Math.max((frame - f0) / dur, 0), 1);
  return t * (2 - t); // easeOutQuad
};
export const smootherstep = (t: number) => {
  const x = Math.min(Math.max(t, 0), 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
export const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

// soft contact shadow (V1) - never a black blob
export const softShadow = (blur = 36, y = 16, a = 0.45) =>
  `0 ${y}px ${blur}px rgba(0,0,0,${a})`;
