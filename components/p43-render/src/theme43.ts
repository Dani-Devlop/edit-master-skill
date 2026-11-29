// PHASE 43 - shared design system (ported proven theme + F15 palette, additive)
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
export const parabolicHop = (frame: number, f0: number, dur = 20) => {
  const t = Math.min(Math.max((frame - f0) / dur, 0), 1);
  return 4 * t * (1 - t); // 0->1->0 arc
};

/* ---- fonts (proven set) ---- */
export const INTER = "Inter";
export const MONTSERRAT = "Montserrat";
export const ARCHIVO = "Archivo Black";
export const MONO = "Space Mono";
export const PLAYFAIR = "Playfair Display";

import { staticFile } from "remotion";
export const FONT_FACES = `
  @font-face { font-family: 'Inter'; src: url('${staticFile("fonts/Inter.ttf")}'); font-weight: 100 900; }
  @font-face { font-family: 'Montserrat'; src: url('${staticFile("fonts/Montserrat.ttf")}'); font-weight: 100 900; }
  @font-face { font-family: 'Archivo Black'; src: url('${staticFile("fonts/ArchivoBlack.ttf")}'); font-weight: 400; }
  @font-face { font-family: 'Space Mono'; src: url('${staticFile("fonts/SpaceMono.ttf")}'); font-weight: 400 700; }
  @font-face { font-family: 'Playfair Display'; src: url('${staticFile("fonts/PlayfairItalic.ttf")}'); font-weight: 400 700; font-style: italic; }
`;

/* ---- F15 VOLT PERSONAL-BRAND palette (PHASE 43 learned ref) ---- */
export const VOLT = "#D8F34A";        // lime volt accent (single accent of F15)
export const PINK_IG = "#DD2A7B";     // pink/magenta ONLY inside the IG avatar-ring gradient
export const IG_RING = `linear-gradient(135deg, ${VOLT} 0%, #F5E04A 22%, #F7C948 40%, #F2688C 68%, ${PINK_IG} 100%)`; // volt->pink ring
export const CANVAS = "#F4F1E9";      // off-white grid canvas
export const CANVAS_LINE = "rgba(21,21,21,0.07)";
export const INK_D = "#151515";       // black cards / dark ink
export const GRAY_TXT = "#8A877F";    // inactive grey list text
export const CARD_DARK = "#0D0D0D";   // dark rounded cards

/* ---- EDIT#1 restrained dark-neon palette (R6: single accent = car red) ---- */
export const CAR_RED = "#E02020";     // caliper/taillight anchor
export const NIGHT = "#07090F";       // dark-neon bg base
