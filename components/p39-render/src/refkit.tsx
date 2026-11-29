// PHASE 39 - REF VOCABULARY KIT (F1-F4 families from docs/REFERENCES.md §2, additive)
// Proven p37 components stay untouched; worlds are Mode A canvases over footage windows.
// Layout safety: face zone y230-540 only exists in Mode B; worlds are opaque canvases.
// All world content sits y<=790; karaoke captions keep the proven bottom plate.
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import {
  W, H, ACCENT, INK, INTER, PLAYFAIR, ARCHIVO, MONTSERRAT,
  popScale, popOpacity, smootherstep, clamp, softShadow,
} from "./theme";

const F = (sec: number) => Math.round(sec * 30);
const MONO = "Space Mono";
const VOLT = "#D8F34A";
const BLUE = "#3D6BFF";
const BLUE_INK = "#EAF0FF";
const NAVY_A = "#0B1E45";
const NAVY_B = "#16346E";
const MAROON_A = "#380B10";
const MAROON_B = "#5E1219";
const GRAY_A = "#EFEDEA";
const GRAY_B = "#E3E0DB";
const PINK = "#FF5CA8";
const INK_D = "#151515";

export const REF_FONT_FACES = `
  @font-face { font-family: 'Space Mono'; src: url('${staticFile("fonts/SpaceMono.ttf")}'); font-weight: 400 700; }
`;

// deterministic pseudo-random (no Math.random in render)
const rnd = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/* ============ shared primitives ============ */

// F1 scramble-decode: letters resolve left->right within dur frames (<=0.6s = 18f)
export const ScrambleText: React.FC<{
  text: string; f0: number; dur?: number; style?: React.CSSProperties;
}> = ({ text, f0, dur = 12, style }) => { // P2: decode <=0.4s (12f @30fps)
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

// F1 highlighter tape behind text (-2deg, slides in)
export const Tape: React.FC<{ f0: number; color?: string; h?: number; children: React.ReactNode;
  tilt?: number; style?: React.CSSProperties }> =
({ f0, color = VOLT, h = 46, tilt = -2, children, style }) => {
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
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

// corner brackets (F1 volt / F3 white)
export const CornerBrackets: React.FC<{ f0: number; color: string; inset?: number; len?: number }> =
({ f0, color, inset = 26, len = 44 }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const s = popScale(f, f0, 10);
  const base: React.CSSProperties = {
    position: "absolute", width: len, height: len, borderColor: color, borderStyle: "solid",
    borderWidth: 0, opacity: popOpacity(f, f0, 6), transform: `scale(${s})`,
  };
  return (
    <>
      <div style={{ ...base, top: inset, left: inset, borderTopWidth: 4, borderLeftWidth: 4 }} />
      <div style={{ ...base, top: inset, right: inset, borderTopWidth: 4, borderRightWidth: 4 }} />
      <div style={{ ...base, bottom: 490, left: inset, borderBottomWidth: 4, borderLeftWidth: 4 }} />
      <div style={{ ...base, bottom: 490, right: inset, borderBottomWidth: 4, borderRightWidth: 4 }} />
    </>
  );
};

// pixel confetti drift/burst (F1 volt / F4 pink)
export const PixelConfetti: React.FC<{ f0: number; color: string; n?: number; yMax?: number; burst?: boolean }> =
({ f0, color, n = 14, yMax = 760, burst }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const t = f - f0;
  const dots = Array.from({ length: n }, (_, i) => {
    const sx = rnd(i * 3.1 + f0) * W;
    const sy0 = 120 + rnd(i * 7.7 + f0) * (yMax - 160);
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

// center brand badge (source brand EKKO allowed; Mode A worlds only)
export const BrandBadge: React.FC<{ f0: number; color?: string }> = ({ f0, color = ACCENT }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f0 + 200) return null;
  const s = popScale(f, f0, 12);
  return (
    <div style={{
      position: "absolute", top: 74, left: 0, right: 0, display: "flex", justifyContent: "center",
      opacity: popOpacity(f, f0, 6), transform: `scale(${s})`,
    }}>
      <div style={{
        background: color, color: "#fff", fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 15,
        letterSpacing: 4, padding: "8px 22px", borderRadius: 999, boxShadow: softShadow(22, 8, 0.4),
      }}>EKKO</div>
    </div>
  );
};

// blob mascot (F4): SVG blob path + eyes; mood: happy | flat
export const Blob: React.FC<{ f0: number; x: number; y: number; size?: number; mood?: "happy" | "flat";
  body?: string; cheek?: string }> =
({ f0, x, y, size = 120, mood = "happy", body = "#FFFFFF", cheek = PINK }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const s = popScale(f, f0, 16);
  const bob = Math.sin(f * 0.09) * 5;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: size, height: size,
      transform: `scale(${s}) translateY(${bob}px)`, filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.18))",
    }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <path d="M50 6 C74 2 94 18 93 42 C92 66 88 88 62 93 C36 98 10 88 8 60 C6 32 22 10 50 6 Z"
          fill={body} stroke="#1A1A1A" strokeWidth={2.5} />
        {mood === "happy" ? (
          <>
            <circle cx={38} cy={44} r={5} fill="#151515" />
            <circle cx={62} cy={44} r={5} fill="#151515" />
            <path d="M40 60 Q50 68 60 60" stroke="#151515" strokeWidth={3} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <rect x={30} y={42} width={16} height={5} rx={2.5} fill="#151515" />
            <rect x={54} y={42} width={16} height={5} rx={2.5} fill="#151515" />
            <path d="M40 63 L60 63" stroke="#151515" strokeWidth={3} strokeLinecap="round" />
          </>
        )}
        <ellipse cx={28} cy={55} rx={6} ry={4} fill={cheek} opacity={0.7} />
        <ellipse cx={72} cy={55} rx={6} ry={4} fill={cheek} opacity={0.7} />
      </svg>
    </div>
  );
};

// scribble ring (F4) - ellipse dash draw-on around a box
export const ScribbleRing: React.FC<{ f0: number; x: number; y: number; w: number; h: number; color?: string }> =
({ f0, x, y, w, h, color = PINK }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const p = smootherstep((f - f0) / 16);
  const C = 2.6 * (w + h);
  return (
    <svg width={w + 40} height={h + 30} viewBox={`0 0 ${w + 40} ${h + 30}`}
      style={{ position: "absolute", left: x - 20, top: y - 15, pointerEvents: "none" }}>
      <ellipse cx={(w + 40) / 2} cy={(h + 30) / 2} rx={w / 2 + 12} ry={h / 2 + 8} fill="none"
        stroke={color} strokeWidth={5} strokeLinecap="round"
        strokeDasharray={C} strokeDashoffset={C * (1 - p)}
        transform={`rotate(-3 ${(w + 40) / 2} ${(h + 30) / 2})`} opacity={0.9} />
    </svg>
  );
};

// node starburst draw-on (F3, 0.45s = 13f staggered)
export const StarburstNodes: React.FC<{ f0: number; cx: number; cy: number; r?: number; n?: number; color?: string }> =
({ f0, cx, cy, r = 120, n = 6, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const nodes = Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(ang) * r * (0.72 + rnd(i * 3.3) * 0.5), y: cy + Math.sin(ang) * r * (0.72 + rnd(i * 6.1) * 0.5) };
  });
  const total = n + 1; // + center
  const step = 13 / total;
  const centerP = clamp((f - f0) / step, 0, 1);
  return (
    <svg width={W} height={300} viewBox={`0 0 ${W} 300`} style={{ position: "absolute", left: 0, top: cy - 150 }}>
      <circle cx={cx} cy={150} r={9 * centerP} fill={color} opacity={centerP * 0.95} />
      {nodes.map((nd, i) => {
        const lp = clamp((f - f0 - step * (i + 1)) / step, 0, 1);
        if (lp <= 0) return null;
        const y2 = 150 + (nd.y - cy);
        const x2 = nd.x;
        return (
          <g key={i}>
            <line x1={cx} y1={150} x2={cx + (x2 - cx) * lp} y2={150 + (y2 - 150) * lp}
              stroke={color} strokeWidth={2.5} opacity={0.85} />
            <circle cx={cx + (x2 - cx) * lp} cy={150 + (y2 - 150) * lp} r={5 * lp} fill={color} />
          </g>
        );
      })}
    </svg>
  );
};

// word odometer (F4 signature; words instead of $ - no numeric claims in transcript)
export const WordOdometer: React.FC<{ f0: number; words: string[]; x: number; y: number; w: number }> =
({ f0, words, x, y, w }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const rollDur = 30; // ~1s roll per ref constant 2.2 (0.9s)
  const p = clamp((f - f0) / rollDur, 0, 1);
  const pos = p * (words.length - 1);            // N-1 transitions
  const idx = Math.min(Math.floor(pos), words.length - 2);
  const frac = Math.min(pos - idx, 1);
  const rowH = 74;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: rowH + 28, overflow: "hidden",
      background: "#FFFFFF", borderRadius: 18, border: `3px solid ${PINK}`,
      boxShadow: softShadow(30, 12, 0.22), padding: "14px 0",
    }}>
      <div style={{ transform: `translateY(${-idx * rowH - frac * rowH}px)` }}>
        {words.map((wd, i) => (
          <div key={i} style={{
            height: rowH, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: ARCHIVO, fontSize: i === words.length - 1 ? 52 : 46,
            color: i === words.length - 1 ? PINK : "#B9B4AC",
          }}>{wd}</div>
        ))}
      </div>
    </div>
  );
};

// app-icon tile + arrow chip (F2/F1)
export const AppTile: React.FC<{ f0: number; x: number; y: number; glyph: string; color: string }> =
({ f0, x, y, glyph, color }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const s = popScale(f, f0, 12);
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: 74, height: 74, borderRadius: 18,
      background: "rgba(255,255,255,0.10)", border: `2.5px solid ${color}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      transform: `scale(${s})`, boxShadow: softShadow(20, 8, 0.35), opacity: popOpacity(f, f0, 6),
    }}>
      <span style={{ fontSize: 30, color }}>{glyph}</span>
    </div>
  );
};

/* ============ Mode A world shell: whip in/out (no hard cuts, REF U6) ============ */
const WorldShell: React.FC<{ f0: number; f1: number; bg: string; children: React.ReactNode }> =
({ f0, f1, bg, children }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const inn = smootherstep((f - f0) / 7);
  const out = smootherstep((f - (f1 - 6)) / 6);
  const scale = 1.1 - 0.1 * inn + 0.1 * out;
  const blur = 14 * (1 - inn) + 12 * out;
  return (
    <AbsoluteFill style={{
      background: bg, transform: `scale(${scale})`,
      filter: blur > 0.4 ? `blur(${blur}px)` : undefined, opacity: clamp(inn * 1.6, 0, 1),
    }}>
      {children}
    </AbsoluteFill>
  );
};

/* ============ F2 BLUE world f466-720: phone-UI + typewriter + orb + tiles ============ */
const PhoneGlass: React.FC<{ f0: number }> = ({ f0 }) => {
  const f = useCurrentFrame();
  const s = popScale(f, f0, 16);
  const line = "you're the most ambitious guy in the world".split(" ");
  const typeF = f0 + 18; // P3: content within 0.5s of card entry (no void)
  const shown = Math.floor(clamp((f - typeF) / 3, 0, line.length));
  const orb = 1 + Math.sin(f * 0.07) * 0.03;
  return (
    <div style={{
      position: "absolute", left: (W - 430) / 2, top: 128, width: 430, height: 560,
      background: "rgba(255,255,255,0.09)", border: "2.5px solid rgba(150,185,255,0.55)",
      borderRadius: 34, backdropFilter: "blur(7px)", transform: `scale(${s})`,
      boxShadow: "0 26px 60px rgba(0,0,0,0.45)", padding: "26px 30px",
      display: "flex", flexDirection: "column", alignItems: "stretch",
    }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 18 }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ width: 7, height: 7, borderRadius: 4, background: "rgba(220,232,255,0.6)" }} />)}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <div style={{
          width: 92, height: 92, borderRadius: "50%", transform: `scale(${orb})`,
          background: `radial-gradient(circle at 38% 34%, rgba(190,212,255,0.95), ${BLUE} 62%)`,
          boxShadow: `0 0 34px ${BLUE}AA, 0 0 70px ${BLUE}55`,
        }} />
      </div>
      <div style={{ width: 140, height: 3, borderRadius: 2, background: `${BLUE}66`, margin: "0 auto 16px" }} />
      <div style={{ minHeight: 148 }}>
        {shown > 0 && (
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: BLUE_INK, lineHeight: 1.3, textAlign: "left" }}>
            {line.slice(0, shown).map((wd, i) => (
              <span key={i} style={{
                background: i >= shown - 1 && f < typeF + line.length * 3 + 10 ? `${BLUE}33` : "transparent",
                borderRadius: 6, padding: "0 5px", opacity: 0.96,
              }}>{wd} </span>
            ))}
          </div>
        )}
      </div>
      {/* P3: DM-reply rows fill the card from ~1.2s - no empty region */}
      {[
        { f0: f0 + 46, txt: "so what do you do about it?", dim: true },
        { f0: f0 + 58, txt: "you take action anyway.", dim: false },
      ].map((r, i) => {
        const rp = popOpacity(f, r.f0, 6);
        if (rp <= 0) return null;
        return (
          <div key={i} style={{
            alignSelf: r.dim ? "flex-start" : "flex-end", maxWidth: 280,
            marginBottom: 10, opacity: rp * 0.95,
            transform: `translateX(${(1 - rp) * (r.dim ? -18 : 18)}px)`,
            background: r.dim ? "rgba(255,255,255,0.12)" : "rgba(216,243,74,0.14)",
            border: r.dim ? "1.5px solid rgba(150,185,255,0.35)" : "1.5px solid rgba(216,243,74,0.55)",
            borderRadius: "14px 14px 4px 14px", padding: "8px 14px",
            fontFamily: INTER, fontWeight: 600, fontSize: 15, color: BLUE_INK,
          }}>{r.txt}</div>
        );
      })}
      <div style={{ position: "absolute", bottom: 24, left: 30, display: "flex", gap: 14 }}>
        <AppTile f0={f0 + 30} x={0} y={0} glyph="&#9889;" color={BLUE_INK} />
        <AppTile f0={f0 + 36} x={88} y={0} glyph="&#9873;" color={BLUE_INK} />
        <div style={{
          position: "absolute", left: 176, top: 0, width: 74, height: 74, borderRadius: 18,
          background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center",
          transform: `scale(${popScale(f, f0 + 42, 12)})`, boxShadow: softShadow(20, 8, 0.4),
        }}>
          <svg width={34} height={26} viewBox="0 0 34 26">
            <line x1={2} y1={13} x2={24} y2={13} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
            <polygon points="22,4 32,13 22,22" fill="#fff" />
          </svg>
        </div>
      </div>
    </div>
  );
};

const OrbitCard: React.FC<{ f0: number; x: number; y: number; w: number; h: number; drift: number; label: string }> =
({ f0, x, y, w, h, drift, label }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  return (
    <div style={{
      position: "absolute", left: x + Math.sin(f * 0.04) * drift, top: y + Math.cos(f * 0.05) * drift * 0.6,
      width: w, height: h, borderRadius: 14, background: "rgba(255,255,255,0.10)",
      border: "2px solid rgba(150,185,255,0.45)", opacity: popOpacity(f, f0, 8) * 0.85,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: MONTSERRAT, fontWeight: 700, fontSize: 12, letterSpacing: 1, color: BLUE_INK,
      boxShadow: "0 14px 30px rgba(0,0,0,0.35)", whiteSpace: "nowrap", overflow: "hidden",
    }}>{label}</div>
  );
};

export const F2World: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => (
  <WorldShell f0={f0} f1={f1} bg={`linear-gradient(165deg, ${NAVY_A} 0%, ${NAVY_B} 30%, #1D3E7E 52%, ${NAVY_B} 74%, ${NAVY_A} 100%)`}>
    <BrandBadge f0={f0 + 6} color={ACCENT} />
    <CornerBrackets f0={f0 + 10} color="rgba(150,185,255,0.7)" inset={30} />
    <PhoneGlass f0={f0 + 8} />
    <OrbitCard f0={f0 + 26} x={12} y={252} w={124} h={60} drift={3} label="GREAT IDEAS" />
    <OrbitCard f0={f0 + 38} x={584} y={330} w={124} h={60} drift={3} label="NO PLANS" />
    <div style={{
      position: "absolute", left: 0, right: 0, top: 726, textAlign: "center",
      fontFamily: MONO, fontSize: 17, color: "rgba(220,232,255,0.85)", letterSpacing: 3,
    }}>
      <ScrambleText text="THE MOST FRUSTRATING THING" f0={f0 + 16} dur={12} />
    </div>
  </WorldShell>
);

/* ============ F1 WHITE+VOLT world f924-1064 ============ */
export const F1World: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  const g1 = popScale(f, f0 + 8, 14);
  const o1 = popOpacity(f, f0 + 8, 6);
  const tileF = f0 + 92;
  return (
    <WorldShell f0={f0} f1={f1} bg={`linear-gradient(180deg, #F7F6F1 0%, ${GRAY_B} 100%)`}>
      <BrandBadge f0={f0 + 6} color={INK_D} />
      <CornerBrackets f0={f0 + 8} color={VOLT} inset={28} />
      <PixelConfetti f0={f0 + 12} color={VOLT} n={16} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center" }}>
        <div style={{
          fontFamily: MONO, fontSize: 26, color: "#333", letterSpacing: 8, marginBottom: 18,
          opacity: popOpacity(f, f0 + 4, 6),
        }}>AND YOU TAKE</div>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 96, color: INK_D, letterSpacing: -2, lineHeight: 1.02,
          transform: `scale(${g1})`, opacity: o1, textShadow: "0 3px 0 rgba(0,0,0,0.08)",
        }}>
          <ScrambleText text="NO ACTION." f0={f0 + 8} dur={12} style={{ fontSize: 96 }} />
        </div>
        <div style={{ marginTop: 26, fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 600, fontSize: 34, color: INK_D }}>
          <Tape f0={f0 + 34} h={44}>on what you actually want to do</Tape>
        </div>
      </div>
      <AppTile f0={tileF} x={W - 150} y={620} glyph="&#8594;" color={INK_D} />
      <div style={{
        position: "absolute", left: 64, top: 640, fontFamily: MONO, fontSize: 17,
        color: "rgba(21,21,21,0.55)", letterSpacing: 3, opacity: popOpacity(f, f0 + 60, 8),
      }}>
        NO PLANS + NO EXECUTION
      </div>
    </WorldShell>
  );
};

/* ============ F4a BLESSING world f1134-1258 ============ */
export const F4aWorld: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  const ex = popScale(f, f0 + 96, 14);
  const exO = popOpacity(f, f0 + 96, 7);
  return (
    <WorldShell f0={f0} f1={f1} bg={`linear-gradient(175deg, ${GRAY_A} 0%, #DDD9D2 100%)`}>
      <BrandBadge f0={f0 + 6} color={INK_D} />
      <PixelConfetti f0={f0 + 20} color={PINK} n={10} yMax={700} />
      <Blob f0={f0 + 8} x={96} y={196} size={150} mood="happy" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontSize: 22, color: "#4A463F", letterSpacing: 7, marginBottom: 10 }}>
          NUNO HAS BEEN SUCH A
        </div>
        <div style={{ position: "relative", display: "inline-block", padding: "6px 26px" }}>
          <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 700, fontSize: 84, color: INK_D }}>
            blessing
          </span>
          <ScribbleRing f0={f0 + 22} x={6} y={-6} w={300} h={100} />
        </div>
        <div style={{ fontFamily: MONO, fontSize: 22, color: "#4A463F", letterSpacing: 7, marginTop: 12 }}>
          IN MY LIFE
        </div>
      </div>
      <div style={{ position: "absolute", left: 66, bottom: 500, display: "flex", gap: 12, alignItems: "flex-end" }}>
        <Blob f0={f0 + 40} x={0} y={0} size={64} mood="happy" body="#FFFFFF" />
        <Blob f0={f0 + 50} x={76} y={10} size={52} mood="happy" body="#FFF6FA" />
      </div>
      <div style={{
        position: "absolute", left: 0, right: 0, top: 660, textAlign: "center",
        fontFamily: ARCHIVO, fontSize: 46, color: INK_D,
        transform: `scale(${ex})`, opacity: exO,
      }}>
        &#8594; <span style={{ color: INK_D }}>IMMEDIATE</span> <span style={{ borderBottom: `8px solid ${PINK}` }}>ACTION.</span>
      </div>
    </WorldShell>
  );
};

/* ============ F4b COMFORTABLE world f1356-1466 ============ */
export const F4bWorld: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  const land = f0 + 32;
  return (
    <WorldShell f0={f0} f1={f1} bg={`linear-gradient(175deg, ${GRAY_A} 0%, #DBD7D0 100%)`}>
      <BrandBadge f0={f0 + 6} color={INK_D} />
      <Blob f0={f0 + 8} x={(W - 170) / 2} y={150} size={170} mood="flat" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontSize: 24, color: "#4A463F", letterSpacing: 5 }}>
          <span style={{ textDecoration: "line-through", textDecorationColor: PINK, textDecorationThickness: 4 }}>
            COMFORTABLE
          </span>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 17, color: "#6E6960", letterSpacing: 3, marginTop: 10, opacity: 0.9 }}>
          I DON'T FEEL COMFORTABLE
        </div>
        <div style={{ fontFamily: MONO, fontSize: 15, color: "#8A857C", letterSpacing: 2, marginTop: 6, opacity: 0.8 }}>
          WITH WHERE I'M AT
        </div>
      </div>
      <WordOdometer f0={f0 + 30} words={["TALK", "TALK", "TALK", "ACTION."]} x={(W - 320) / 2} y={470} w={320} />
      {f >= land && f < land + 14 && <PixelConfetti f0={land} color={PINK} n={18} yMax={640} burst />}
      <div style={{
        position: "absolute", left: 0, right: 0, top: 640, textAlign: "center",
        fontFamily: MONO, fontSize: 18, color: "#4A463F", letterSpacing: 5,
        opacity: popOpacity(f, land, 8),
      }}>
        THE ONLY PLACE TO GO
      </div>
    </WorldShell>
  );
};

/* ============ F3 MAROON world f2022-2066 ============ */
export const F3World: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  const stripes = "repeating-linear-gradient(135deg, rgba(255,255,255,0.14) 0 10px, rgba(0,0,0,0.14) 10px 20px)";
  return (
    <WorldShell f0={f0} f1={f1} bg={`linear-gradient(170deg, ${MAROON_A} 0%, ${MAROON_B} 62%, #2C070B 100%)`}>
      {/* P3: pixel-grid backdrop present from frame 1 - world never reads empty */}
      <AbsoluteFill style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "44px 44px", opacity: 0.8,
      }} />
      <BrandBadge f0={f0 + 4} color={ACCENT} />
      <CornerBrackets f0={f0 + 4} color="rgba(255,255,255,0.85)" inset={26} />
      <PixelConfetti f0={f0 + 8} color="#FFFFFF" n={12} yMax={700} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 236, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 58, color: "#FFFFFF", letterSpacing: 4 }}>
          <ScrambleText text="THE PAIN" f0={f0 + 4} dur={12} />
        </div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: "rgba(255,255,255,0.75)", letterSpacing: 6, marginTop: 16 }}>
          <ScrambleText text="OF STAYING THE SAME" f0={f0 + 8} dur={12} />
        </div>
        {/* P3: bracket chips fill mid-band from frame 1 */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 14, marginTop: 22,
          fontFamily: MONO, fontSize: 15, letterSpacing: 3,
        }}>
          <span style={{
            border: "2px solid rgba(255,255,255,0.55)", color: "rgba(255,255,255,0.8)",
            padding: "7px 16px", borderRadius: 6, opacity: popOpacity(f, f0 + 2, 5),
          }}>[ SAME ]</span>
          <span style={{
            border: "2px solid rgba(255,255,255,0.9)", color: "#FFFFFF",
            background: "rgba(255,255,255,0.10)", padding: "7px 16px", borderRadius: 6,
            opacity: popOpacity(f, f0 + 6, 5),
          }}>[ CHANGE ]</span>
        </div>
      </div>
      <StarburstNodes f0={f0 + 18} cx={W / 2} cy={560} r={118} n={6} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 470, height: 34, opacity: 0.5, background: stripes }} />
    </WorldShell>
  );
};

/* ============ HOOK39 (P1): upper-third lockup, NO card over face/mic, NO full-frame red wash.
   P2: scramble decodes <=0.4s (12f); line2 resolves by f28 = 0.93s. ============ */
export const Hook39: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 48) return null;
  const s1 = popScale(f, 3, 12);
  const s2 = popScale(f, 16, 12);
  const o1 = popOpacity(f, 3, 6);
  const o2 = popOpacity(f, 16, 6);
  const out = smootherstep((f - 40) / 6);
  const shadow = "0 6px 26px rgba(0,0,0,0.78), 0 2px 10px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)";
  return (
    <AbsoluteFill>
      <div style={{
        position: "absolute", top: 104, left: 44, textAlign: "left",
        transform: `rotate(-2.5deg)`,
      }}>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 72, color: INK, letterSpacing: -1,
          transform: `scale(${s1})`, opacity: o1 * (1 - out),
          lineHeight: 1.05, textShadow: shadow, transformOrigin: "left center",
        }}>
          NO <span style={{ color: ACCENT }}><ScrambleText text="ACTION." f0={3} dur={12} /></span>
        </div>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 58, color: INK, marginTop: 10, letterSpacing: -1,
          transform: `scale(${s2})`, opacity: o2 * (1 - out),
          lineHeight: 1.05, textShadow: shadow, transformOrigin: "left center",
        }}>
          NO <span style={{ color: ACCENT }}><ScrambleText text="EXECUTION." f0={16} dur={12} /></span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============ brand end-card: clean EKKO CAST over the source glitch-decay tail (f2430-2454) ============ */
export const EndCard39: React.FC<{ f0: number }> = ({ f0 }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const lf = f - f0;
  const s = popScale(lf, 0, 14);
  const fade = lf > 19 ? 1 - (lf - 19) / 3 : 1;
  return (
    <AbsoluteFill style={{
      background: "#050505", opacity: Math.min(Math.max(fade, 0), 1),
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{ textAlign: "center", transform: `scale(${s})` }}>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 84, color: ACCENT, letterSpacing: 6,
          textShadow: `0 0 34px ${ACCENT}55`,
        }}>EKKO CAST</div>
        <div style={{
          height: 7, width: `${Math.min(lf / 10, 1) * 100}%`, background: ACCENT,
          margin: "16px auto 0", borderRadius: 4,
        }} />
      </div>
    </AbsoluteFill>
  );
};

/* ============ breather micro-accent: red brackets + confetti tail over footage (Mode B, f1070-1132) ============ */
export const BreatherTail: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const inn = smootherstep((f - f0) / 8);
  const out = smootherstep((f - (f1 - 8)) / 8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: inn * (1 - out) }}>
      <div style={{
        position: "absolute", top: 118, left: 34, width: 46, height: 46,
        borderTop: `4px solid ${ACCENT}`, borderLeft: `4px solid ${ACCENT}`,
        borderRadius: 3, opacity: 0.9,
      }} />
      <div style={{
        position: "absolute", top: 118, right: 34, width: 46, height: 46,
        borderTop: `4px solid ${ACCENT}`, borderRight: `4px solid ${ACCENT}`,
        borderRadius: 3, opacity: 0.9,
      }} />
      <PixelConfetti f0={f0 + 4} color={ACCENT} n={7} yMax={300} />
    </div>
  );
};

/* ============ TripleStack39: proven listicle + PRIORITY CHIPS (F2 ref 3.3) ============ */
const Chip: React.FC<{ f0: number; label: string; kind: "fill" | "outline" | "dim" }> =
({ f0, label, kind }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const s = popScale(f, f0, 10);
  const style: React.CSSProperties =
    kind === "fill" ? { background: ACCENT, color: "#fff" }
    : kind === "outline" ? { border: `2.5px solid ${ACCENT}`, color: "#fff", background: "rgba(0,0,0,0.35)" }
    : { border: "2.5px solid rgba(255,255,255,0.45)", color: "rgba(255,255,255,0.75)", background: "rgba(0,0,0,0.35)" };
  return (
    <span style={{
      display: "inline-block", marginLeft: 12, transform: `scale(${s})`, transformOrigin: "left center",
      fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 14, letterSpacing: 2,
      padding: "4px 12px", borderRadius: 999, ...style, opacity: popOpacity(f, f0, 5),
    }}>{label}</span>
  );
};

export const TripleStack39: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 724 || f > 798) return null;
  const rows = [
    { n: "1", label: "YOU WANT TO DO THIS.", chip: "HIGH", kind: "fill" as const, f0: 729 },
    { n: "2", label: "YOU WANT TO DO THAT.", chip: "MED", kind: "outline" as const, f0: 747 },
    { n: "3", label: "AND THIS.", chip: "LOW", kind: "dim" as const, f0: 765 },
  ];
  const outT = smootherstep((f - 787) / 8);
  return (
    <div style={{ position: "absolute", left: 64, top: 628, width: 520, opacity: 1 - outT }}>
      {rows.map((r, i) => {
        const s = popScale(f, r.f0, 12);
        const o = popOpacity(f, r.f0, 6);
        const barFill = smootherstep((f - r.f0 - 6) / 16);
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 16, marginBottom: 16,
            transform: `translateX(${(1 - s) * -60}px) scale(${s})`, opacity: o,
          }}>
            <div style={{
              width: 48, height: 48, background: "rgba(10,10,10,0.88)", border: `2.5px solid ${ACCENT}`,
              transform: "rotate(45deg)", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: softShadow(24, 8, 0.5), borderRadius: 6, flexShrink: 0,
            }}>
              <span style={{ transform: "rotate(-45deg)", fontFamily: ARCHIVO, fontSize: 22, color: "#fff" }}>{r.n}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, color: "#fff", letterSpacing: 0.5, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
                {r.label}<Chip f0={r.f0 + 8} label={r.chip} kind={r.kind} />
              </div>
              <div style={{ height: 6, marginTop: 6, background: "rgba(255,255,255,0.18)", borderRadius: 3 }}>
                <div style={{ width: `${barFill * 100}%`, height: "100%", background: ACCENT, borderRadius: 3 }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
