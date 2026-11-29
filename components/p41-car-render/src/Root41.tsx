// PHASE 41 - Porsche 911 GT3 cinematic b-roll edit (no speech -> no karaoke)
// Grammar: video-shotcraft shot recipes (beat-synced cuts, 2.5D camera, film SFX)
// Helpers: histmap (smootherstep S-curves, spring_pop, soft contact shadows)
// Discipline: V1-V7 - ONE accent (red caliper/taillight anchor), no internal labels,
// auto-fit text, face-safe, clean shadows, natural sunset grade + subtle grain/halation.
import React from "react";
import {
  AbsoluteFill, Audio, Composition, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import { smootherstep, clamp, popScale, popOpacity, softShadow } from "./theme";

export const W = 720;
export const H = 1280;
export const FPS = 30;
export const ACCENT = "#E00000"; // red caliper / taillight anchor - the palette anchor
export const INK = "#FFFFFF";
export const MONO = "Space Mono";
export const ARCHIVO = "Archivo Black";
export const MONT = "Montserrat";
export const INTER = "Inter";

const FONT_FACES = `
  @font-face { font-family: 'Inter'; src: url('${staticFile("fonts/Inter.ttf")}'); font-weight: 100 900; }
  @font-face { font-family: 'Montserrat'; src: url('${staticFile("fonts/Montserrat.ttf")}'); font-weight: 100 900; }
  @font-face { font-family: 'Archivo Black'; src: url('${staticFile("fonts/ArchivoBlack.ttf")}'); font-weight: 400; }
  @font-face { font-family: 'Space Mono'; src: url('${staticFile("fonts/SpaceMono.ttf")}'); font-weight: 400 700; }
`;

const VIDEO = staticFile("media/car.mp4");
const MASTER_FRAMES = 391; // 13.017s @30fps
const F = (sec: number) => Math.round(sec * FPS);

// ---- native source cut grid (measured @15fps frame-diff, deltas 14-85) ----
const CUTS = [1.667, 2.733, 3.8, 4.933, 6.0, 7.133, 8.2, 9.267, 10.4, 11.467];
const SHOTS: Array<[number, number]> = [];
{
  let prev = 0;
  for (const c of CUTS) { SHOTS.push([F(prev), F(c)]); prev = c; }
  SHOTS.push([F(11.467), MASTER_FRAMES]);
}
const shotAt = (f: number) => {
  for (let i = 0; i < SHOTS.length; i++) if (f >= SHOTS[i][0] && f < SHOTS[i][1]) return i;
  return SHOTS.length - 1;
};

/* ============ film grade stack (natural sunset: warm, subtle grain/halation/vignette) ============ */
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const jx = Math.floor((f * 61) % 240) - 120;
  const jy = Math.floor((f * 97) % 240) - 120;
  return (
    <AbsoluteFill style={{
      backgroundImage: `url(${staticFile("noise.png")})`,
      backgroundRepeat: "repeat", opacity: 0.10, mixBlendMode: "overlay",
      transform: `translate(${jx}px, ${jy}px)`,
    }} />
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 52%, rgba(20,8,4,0.36) 100%)",
  }} />
);

const Halation: React.FC = () => (
  <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 50% 30%, rgba(255,176,120,0.12) 0%, rgba(255,140,90,0.05) 38%, rgba(0,0,0,0) 68%)",
    mixBlendMode: "screen",
  }} />
);

/* ============ spec chip with leader line (VERIFIED specs only; windowed to its shot) ============ */
const SpecChip: React.FC<{
  f0: number; f1: number; x: number; y: number; ax: number; ay: number; label: string; big?: boolean;
}> = ({ f0, f1, x, y, ax, ay, label, big }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const s = popScale(f, f0, 12);
  const o = popOpacity(f, f0, 5);
  const outT = smootherstep((f - (f1 - 6)) / 6);
  const lineP = smootherstep((f - f0 - 4) / 10);
  const dx = ax - x, dy = ay - y;
  return (
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      opacity: (1 - outT) * o,
    }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <line x1={x} y1={y} x2={x + dx * lineP} y2={y + dy * lineP}
          stroke={ACCENT} strokeWidth={3} opacity={0.92 * o} strokeDasharray="8 5" />
        <circle cx={x + dx * lineP} cy={y + dy * lineP} r={8 * lineP} fill={ACCENT} opacity={o} />
        <circle cx={x + dx * lineP} cy={y + dy * lineP} r={8 * lineP * lineP} fill="none"
          stroke="#FFFFFF" strokeWidth={2.5} opacity={0.8 * o} />
      </svg>
      <div style={{
        position: "absolute", left: x, top: y - 58,
        transform: `translateX(${ax > x ? 8 : -8}px) scale(${s})`, transformOrigin: ax > x ? "left center" : "right center",
        background: "rgba(8,8,8,0.80)", border: `2.5px solid ${ACCENT}`, borderRadius: 11,
        padding: big ? "11px 20px" : "9px 16px",
        boxShadow: softShadow(26, 10, 0.5),
      }}>
        <span style={{
          fontFamily: MONT, fontWeight: 800, fontSize: big ? 30 : 24, color: INK,
          letterSpacing: 1.5, whiteSpace: "nowrap",
        }}>{label}</span>
      </div>
    </div>
  );
};

/* ============ rpm odometer (wing detail shot; rolls to VERIFIED 9,000) ============ */
const RpmOdometer: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const roll = f1 - f0 - 10;
  const p = smootherstep((f - f0) / roll);
  const v = Math.round(6500 + 2500 * p);
  const settled = p >= 1;
  const txt = v.toLocaleString("en-US");
  const outT = smootherstep((f - (f1 - 5)) / 5);
  return (
    <div style={{
      position: "absolute", left: 56, bottom: 360, transform: `scale(${popScale(f, f0, 12)})`,
      transformOrigin: "left bottom", opacity: popOpacity(f, f0, 6) * (1 - outT),
    }}>
      <div style={{
        background: "rgba(8,8,8,0.80)", borderRadius: 16, border: "2.5px solid rgba(255,255,255,0.22)",
        padding: "14px 24px 12px", boxShadow: softShadow(34, 14, 0.55),
        display: "flex", alignItems: "baseline", gap: 12,
      }}>
        <span style={{
          fontFamily: MONO, fontWeight: 700, fontSize: 56, color: settled ? ACCENT : INK,
          letterSpacing: 2, fontVariantNumeric: "tabular-nums",
        }}>{txt}</span>
        <span style={{ fontFamily: MONO, fontSize: 22, color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>RPM</span>
      </div>
      {settled && (
        <div style={{
          marginTop: 10, display: "inline-block", background: ACCENT, color: "#fff",
          fontFamily: MONT, fontWeight: 800, fontSize: 17, letterSpacing: 3,
          padding: "6px 16px", borderRadius: 999, transform: `scale(${popScale(f, f1 - 10, 10)})`,
          transformOrigin: "left center", boxShadow: softShadow(20, 8, 0.45),
        }}>REDLINE</div>
      )}
    </div>
  );
};

/* ============ name lower-third (proven card style, red border-left) ============ */
const NameTag: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const inn = popScale(f, f0, 14);
  const outT = smootherstep((f - (f1 - 8)) / 8);
  return (
    <div style={{
      position: "absolute", left: 44, bottom: 258, opacity: (1 - outT) * popOpacity(f, f0, 6),
      transform: `translateX(${(1 - inn) * -44}px) scale(${inn})`, transformOrigin: "left bottom",
    }}>
      <div style={{
        background: "rgba(8,8,8,0.82)", borderLeft: `6px solid ${ACCENT}`, borderRadius: 10,
        padding: "13px 24px 11px 18px", boxShadow: softShadow(34, 12, 0.5),
      }}>
        <div style={{ fontFamily: MONO, fontSize: 15, color: ACCENT, letterSpacing: 5, marginBottom: 4 }}>
          PORSCHE
        </div>
        <div style={{ fontFamily: ARCHIVO, fontSize: 40, color: INK, letterSpacing: 0.5 }}>
          911 GT3
        </div>
      </div>
    </div>
  );
};

/* ============ kinetic lockup (hook) ============ */
const Lockup: React.FC<{ f0: number; f1: number; eyebrow: string; word: string; y?: number }> =
({ f0, f1, eyebrow, word, y }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const inn = popScale(f, f0, 16);
  const o = popOpacity(f, f0, 7);
  const outT = smootherstep((f - (f1 - 7)) / 7);
  const sweep = smootherstep((f - f0 - 10) / 14);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: y ?? 400, textAlign: "center",
      opacity: o * (1 - outT), transform: `scale(${inn})`, transformOrigin: "center",
    }}>
      <div style={{
        fontFamily: MONO, fontSize: 22, color: INK, letterSpacing: 10,
        marginBottom: 10, textShadow: softShadow(20, 8, 0.8),
      }}>{eyebrow}</div>
      <div style={{
        fontFamily: ARCHIVO, fontSize: 168, color: INK, lineHeight: 0.95,
        letterSpacing: -2, textShadow: "0 10px 44px rgba(0,0,0,0.66), 0 2px 10px rgba(0,0,0,0.7)",
      }}>
        {word}
      </div>
      <div style={{
        height: 10, width: `${sweep * 78}%`, background: ACCENT, margin: "18px auto 0",
        borderRadius: 5, boxShadow: `0 0 26px ${ACCENT}66`,
      }} />
    </div>
  );
};

/* ============ outro wordmark + seamless loop-hold (frozen cold-open frame, no fade) ============ */
const Outro41: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 356) return null;
  const hold = smootherstep((f - 378) / 6); // counter the source's own fade-out: blend to frozen frame 0
  const sweep = smootherstep((f - 360) / 9);
  return (
    <AbsoluteFill>
      {f >= 378 && (
        <AbsoluteFill style={{ opacity: hold * 0.95 }}>
          <Img src={staticFile("media/car_f0.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </AbsoluteFill>
      )}
      <div style={{
        position: "absolute", left: 0, right: 0, top: 470, textAlign: "center",
        opacity: popOpacity(f, 356, 6),
        transform: `scale(${popScale(f, 356, 14)})`,
      }}>
        <div style={{
          fontFamily: MONO, fontSize: 20, color: INK, letterSpacing: 12,
          marginBottom: 10, textShadow: softShadow(20, 8, 0.85),
        }}>PORSCHE</div>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 110, color: INK, letterSpacing: -1,
          textShadow: "0 10px 44px rgba(0,0,0,0.68), 0 2px 10px rgba(0,0,0,0.72)",
        }}>911 GT3</div>
        <div style={{
          height: 8, width: `${sweep * 64}%`, background: ACCENT, margin: "16px auto 0",
          borderRadius: 4, boxShadow: `0 0 24px ${ACCENT}66`,
        }} />
      </div>
    </AbsoluteFill>
  );
};

/* ============ tape (ref F1 highlighter, single-accent red; windowed) ============ */
const Tape41: React.FC<{ f0: number; f1: number; children: React.ReactNode; y: number }> =
({ f0, f1, children, y }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const w = smootherstep((f - f0) / 10);
  const outT = smootherstep((f - (f1 - 6)) / 6);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: y, textAlign: "center",
      opacity: popOpacity(f, f0, 5) * (1 - outT),
    }}>
      <span style={{ position: "relative", display: "inline-block", transform: "rotate(-1.6deg)" }}>
        <span style={{
          position: "absolute", left: -14, right: -14 + (1 - w) * 120, top: "6%", height: "88%",
          background: ACCENT, opacity: 0.88, borderRadius: 4,
        }} />
        <span style={{
          position: "relative", fontFamily: ARCHIVO, fontSize: 40, color: INK, letterSpacing: 1,
          textShadow: "0 2px 8px rgba(0,0,0,0.35)",
        }}>{children}</span>
      </span>
    </div>
  );
};

/* ============ per-shot 2.5D camera (histmap smootherstep S-curves) ============ */
// shot order: wide hook / front moving / front 3/4 / WING detail / wide rear / wheel close /
//             profile pull-back / dash / sill / seats / rear tail outro
const CAM: Array<{ s0: number; s1: number; x0: number; x1: number; y0: number; y1: number }> = [
  { s0: 1.00, s1: 1.09, x0: 8, x1: -10, y0: 0, y1: -5 },   // S0 wide hook push
  { s0: 1.07, s1: 1.14, x0: -6, x1: 8, y0: -2, y1: 3 },    // S1 front moving
  { s0: 1.09, s1: 1.12, x0: 16, x1: -12, y0: 0, y1: 0 },   // S2 rear 3/4 pan
  { s0: 1.10, s1: 1.18, x0: 5, x1: -7, y0: 0, y1: -7 },    // S3 wing detail slow push
  { s0: 1.05, s1: 1.12, x0: -8, x1: 9, y0: 2, y1: -5 },    // S4 wide rear push
  { s0: 1.10, s1: 1.11, x0: -18, x1: 14, y0: 0, y1: 0 },   // S5 wheel close pan
  { s0: 1.13, s1: 1.04, x0: 14, x1: -12, y0: 0, y1: 2 },   // S6 profile PULL-BACK reveal
  { s0: 1.10, s1: 1.17, x0: -5, x1: 8, y0: 0, y1: 0 },     // S7 dash push (critic r2: was timid)
  { s0: 1.12, s1: 1.19, x0: 7, x1: -8, y0: 0, y1: -2 },    // S8 sill (critic r2: was timid)
  { s0: 1.10, s1: 1.15, x0: -7, x1: 5, y0: 0, y1: 0 },     // S9 seats
  { s0: 1.08, s1: 1.11, x0: 0, x1: 0, y0: 0, y1: -4 },     // S10 tail outro
];

const Scene41: React.FC = () => {
  const f = useCurrentFrame();
  const i = shotAt(f);
  const [fa, fb] = SHOTS[i];
  const c = CAM[i];
  const t = clamp((f - fa) / Math.max(fb - fa, 1), 0, 1);
  // critic r1: visible ease-out (fast attack, gentle settle) instead of near-linear
  const e = 1 - Math.pow(1 - t, 3);
  const scale = c.s0 + (c.s1 - c.s0) * e;
  const x = c.x0 + (c.x1 - c.x0) * e;
  const y = c.y0 + (c.y1 - c.y0) * e;
  // whip-in on every native cut (3-frame directional blur flick)
  const wt = f - fa;
  const whip = wt < 3 ? 1 - wt / 3 : 0;
  const blur = whip * 11;
  const kick = 1 + whip * 0.035;
  return (
    <AbsoluteFill style={{ background: "#0A0806", justifyContent: "center", alignItems: "center" }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden",
        transform: `scale(${scale * kick}) translate(${x}px, ${y}px)`,
        filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined,
      }}>
        <OffthreadVideo src={VIDEO} muted
          style={{ filter: "saturate(1.05) contrast(1.03) brightness(1.04)" }} />
      </div>
      <Halation />
      <Vignette />
      <Grain />
      {/* ---- beat-synced graphics (single accent RED; VERIFIED specs only) ---- */}
      {/* S0 wide hook 0-50 */}
      <Lockup f0={3} f1={46} eyebrow="PORSCHE 911" word="GT3" y={430} />
      {/* S1 front moving 50-82: name card */}
      <NameTag f0={54} f1={80} />
      {/* S2 front 3/4 82-114: 0-100 chip -> front wheel */}
      <SpecChip f0={86} f1={112} x={170} y={486} ax={478} ay={668} label="0–100 · 3.4S" />
      {/* S3 wing detail 114-148: rpm odometer roll -> 9,000 */}
      <RpmOdometer f0={118} f1={146} />
      {/* S4 wide rear 148-180: 4.0L chip -> engine deck */}
      <SpecChip f0={152} f1={178} x={96} y={470} ax={505} ay={596} label="4.0L FLAT-6" />
      {/* S5 wheel close 180-214: forged wheels chip -> wheel */}
      <SpecChip f0={184} f1={212} x={92} y={462} ax={420} ay={620} label="20&#8243;/21&#8243; FORGED" />
      {/* S6 profile pull-back 214-246: tape + top speed chip */}
      <Tape41 f0={220} f1={244} y={352}>NATURALLY ASPIRATED</Tape41>
      <SpecChip f0={228} f1={244} x={92} y={486} ax={400} ay={648} label="318 KM/H" big />
      {/* S7-S9: clean footage breather (dash / sill / seats) */}
      {/* S10 tail 344-391: outro wordmark + loop-hold */}
      <Outro41 />
    </AbsoluteFill>
  );
};

/* ============ sparse one-shot foley under engine bed (0.14-0.30 gain) ============ */
const CUES: Array<[string, number, number]> = [
  ["impact", 0.03, 0.32], // hook lockup
  // critic r1+r2 both measured foley transients +5-6f late (SFX wav attack ramp):
  // all cut-timed cues shifted 0.17s earlier so ENERGY peaks land ON the cuts.
  ["whoosh", 1.497, 0.22], ["whoosh", 2.563, 0.22], ["whoosh", 3.63, 0.22],
  ["riser", 3.63, 0.20], // into wing detail
  ["tick", 4.1, 0.13], ["tick", 4.3, 0.13], ["tick", 4.5, 0.13], ["tick", 4.7, 0.13],
  ["impact", 4.71, 0.28], // odometer settles 9,000
  ["whoosh", 4.763, 0.22], ["whoosh", 5.83, 0.22], ["whoosh", 6.963, 0.22],
  ["impact", 7.19, 0.26], // tape lands
  ["whoosh", 8.03, 0.22], ["whoosh", 9.097, 0.20], ["whoosh", 10.23, 0.20],
  ["whoosh", 11.297, 0.22],
  ["impact", 12.2, 0.26], // outro wordmark beat
  ["whoosh", 12.72, 0.16], // smooth the source tail drop
];

const Sound41: React.FC = () => (
  <>
    <Audio src={staticFile("media/car.mp4")} volume={1.0} />
    {CUES.map(([name, sec, gain], i) => (
      <Sequence key={i} from={F(sec)} durationInFrames={240}>
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={gain} />
      </Sequence>
    ))}
  </>
);

export const CarReel41: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0806" }}>
    <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
    <Sequence from={0} durationInFrames={MASTER_FRAMES}>
      <Scene41 />
    </Sequence>
    <Sound41 />
  </AbsoluteFill>
);

export const RemotionRoot41: React.FC = () => (
  <>
    <Composition
      id="CarReel41"
      component={CarReel41}
      durationInFrames={MASTER_FRAMES}
      fps={FPS}
      width={W}
      height={H}
    />
  </>
);
