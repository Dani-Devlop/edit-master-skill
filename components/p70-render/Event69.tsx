// PHASE 69 - v69: v68 (v66 grammar + PRO SUITE v1) + PRO EDIT SUITE v2 upgrades.
// Base: Event68.tsx grammar (captions/cards/F22/kinetic/typewriter/mind-map pixel-identical
// except the TX1 anim entrances and MO1 blur mask below - both asserted).
// NEW (all inside Remotion 4.0.547 local - ENGINE LOCK; FilmCraft/MotionCraft MCP not exposed
// in this sandbox -> implemented as Remotion layers per the engine-lock fallback rule):
//   MO1 true motion blur   directional blur proportional to LAYER VELOCITY (180-deg shutter
//                          equivalent) on F22 moves + whips ONLY; static text/plates/face-at-rest
//                          never blurred (captions/cards are OUTSIDE the blur wrappers; blur
//                          mask precomputed + asserted = blur69_mask.json).
//   TX1 text-anim library  src/textanim.tsx (fade/slide/bounce/elastic/typewriter, genre-
//                          guarded K3/K4). This video: elastic on mind-map center node + bounce
//                          on end-card final glyph = 2 new usages (max 2/video). Karaoke UNCHANGED.
//   K  kinetic beat-snap   kinetic pops snapped to music beats within +/-80ms (kin69.json;
//                          sentence-start rule wins -> some words no-snap, shift 0).
//   TX2 FA/EN support      src/rtl69.tsx + Vazirmatn fonts registered; FA captions NOT burned
//                          (owner protocol: feature-registered + v69_fa.srt delivered for test).
// Audio (not in this comp): v69 remix = source voice stem + NR + gate + smart-ducked Wallpaper
// bed + beat-snapped SFX/hits (scripts/p69/s3c/s6; I=-14.0 TP<=-1.7; guard allows remix).
// PHASE 70 (v70): N2 verdict fix (owner R3) - mask_wipe@164 -> whip (demo enter), applied as a
//   composition-level override (shared v57.1 EDL untouched) + segment splice (only chunk 1
//   re-rendered, chunks 2/3 reused; outside frames 164-171 output = v69). Video-only change:
//   the whoosh SFX at f156 (trans@164) already serves both transition types (s6_mix69.py line
//   131 vs 134 - identical file/gain), so the audio stream is v69's untouched mix.
//   OG poster head frame prepended at PACKAGING level (not in this comp) - see og70 pipeline.
import React from "react";
import {
  AbsoluteFill, OffthreadVideo, Sequence, Img, spring, staticFile, useCurrentFrame,
  useVideoConfig, interpolate, Easing,
} from "remotion";
import { INTER, FONT_FACES } from "./theme45";
import { animStyle } from "./textanim";
import f22manifest from "./f22_manifest.json";
import kin69 from "./kin69.json";

const ACCENT = "#E8833A";
const VIDEO = staticFile("media/tech57_source.mp4");
const INSERT = staticFile("media/insert57.mp4");
const F22W = (f22manifest as any).windows as any[];

const Shadow = { textShadow: "0 2px 14px rgba(0,0,0,0.60), 0 0 6px rgba(0,0,0,0.35)" } as const;
const Plate = {
  background: "rgba(10,10,12,0.55)",
  borderRadius: 18,
  padding: "14px 26px",
  boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
} as const;

const fitFont = (text: string, base = 44) => {
  const w = (fs: number) => text.length * 0.52 * fs;
  for (const fs of [base, 40, 36, 32, 30, 28]) {
    if (w(fs) <= 560) return fs;
  }
  return 28;
};

const f22win = (comp: number) =>
  F22W.find((w) => comp >= w.comp_from && comp < w.comp_to);

const f22t = (w: any, layer: "bg" | "fg", comp: number) =>
  w[layer][comp - w.comp_from] as { s: number; tx: number; ty: number; r: number; ax: number; ay: number };

const tstr = (t: { s: number; tx: number; ty: number; r: number }) =>
  `translate(${t.tx.toFixed(2)}px, ${t.ty.toFixed(2)}px) rotate(${t.r.toFixed(3)}deg) scale(${t.s.toFixed(4)})`;

// ---- PHASE 69 MO1: directional blur defs (velocity-proportional, 180-deg shutter equiv) ----
// stdDeviation quantized to 0.5px steps (K3-style cap: max 6px); direction via rotation wrapper.
const BLUR_MAX = 6;
const DirDefs: React.FC = () => {
  const defs = [];
  for (let s = 0.5; s <= BLUR_MAX + 0.001; s += 0.5) {
    const sv = s.toFixed(1);
    defs.push(
      <filter key={sv} id={`dirb${sv}`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation={`${sv} 0`} />
      </filter>
    );
  }
  return <svg width={0} height={0} style={{ position: "absolute" }}><defs>{defs}</defs></svg>;
};
/** quantize std to the 0.5-step filter ids */
const dirId = (std: number) => `dirb${(Math.max(0.5, Math.min(BLUR_MAX, Math.round(std * 2) / 2))).toFixed(1)}`;
/** velocity -> (filter id, angle deg); null when below the motion threshold */
const dirBlur = (dx: number, dy: number): { id: string; angle: number } | null => {
  const speed = Math.hypot(dx, dy);
  if (speed < 3) return null;                    // static / face-at-rest: NEVER blurred
  const std = Math.min(BLUR_MAX, 0.45 * speed);  // 180-deg shutter equiv: trail ~ 1 frame
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { id: dirId(std), angle };
};
const DirWrap: React.FC<{ blur: { id: string; angle: number } | null; w: number; h: number; children: React.ReactNode }> =
  ({ blur, w, h, children }) => {
    if (!blur) return <AbsoluteFill>{children}</AbsoluteFill>;
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{
          position: "absolute", width: w, height: h, overflow: "visible",
          transform: `rotate(${blur.angle.toFixed(2)}deg)`,
          filter: `url(#${blur.id})`, willChange: "filter, transform",
        }}>
          <div style={{ width: w, height: h, transform: `rotate(${(-blur.angle).toFixed(2)}deg)` }}>
            {children}
          </div>
        </div>
      </AbsoluteFill>
    );
  };

// ---- PHASE 68: kinetic word registry (K1: max 3; K4 genre lock tech-demo OK) ----
// PHASE 69: pop start snapped to beat via kin69.json shift (sentence-start rule wins -> 0).
const KINETIC: Record<string, { effect: string; amp: number; reason: string }> = {
  stopped: { effect: "scale", amp: 0.15, reason: "Murch peak: punch 0.16 @377 on the betrayal beat ('YouTube already stopped recommending')" },
  "drop,": { effect: "scale+rotate", amp: 0.15, reason: "crash-zoom sync word (F22 M3 snap @536-546); scale+2.5deg accent lands ON the move" },
  "magical.": { effect: "bounce", amp: 0.08, reason: "positive Murch peak: punch 0.16 @1812 ('makes YouTube so magical')" },
};
const kinShift = (word: string): number => {
  const k = (kin69 as Record<string, { shift_frames?: number }>)[word];
  return k && typeof k.shift_frames === "number" ? k.shift_frames : 0;
};

const kineticStyle = (word: string, local: number, fps: number): React.CSSProperties | null => {
  const k = KINETIC[word];
  if (!k) return null;
  const t = local; // frames since word window start
  let s = 1;
  let r = 0;
  if (k.effect === "scale" || k.effect === "scale+rotate") {
    const inR = interpolate(t, [0, 5], [0, 1], {
      easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    s = 1 + k.amp * inR;
    if (k.effect === "scale+rotate") r = -2.5 * inR;
  } else if (k.effect === "bounce") {
    const pop = spring({ frame: t, fps, config: { damping: 9, mass: 0.55, stiffness: 260 } });
    s = 1 + k.amp * pop;
  }
  return {
    display: "inline-block",
    transform: `scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}deg)`,
    transformOrigin: "50% 50%",
    willChange: "transform",
  };
};

// ---- PHASE 68: V4 chromatic aberration envelope (fast-motion sub-windows only) ----
const ABERR: Array<{ from: number; to: number; tag: string }> = [
  { from: 164, to: 170, tag: "whip-164" }, // PHASE 70 N2: new whip window (was mask_wipe)
  { from: 200, to: 208, tag: "m1-entry" },
  { from: 536, to: 546, tag: "m3-crash" },
  { from: 848, to: 856, tag: "m2-entry" },
  { from: 931, to: 937, tag: "whip-931" },
  { from: 1623, to: 1629, tag: "whip-1623" },
];
const aberrAmt = (comp: number) => {
  const w = ABERR.find((a) => comp >= a.from && comp < a.to);
  if (!w) return 0;
  const rise = interpolate(comp, [w.from, w.from + 2], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const fall = interpolate(comp, [w.to - 3, w.to], [1, 0], {
    easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return Math.min(rise, fall);
};
const ChannelFilters = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id="chR68"><feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
      <filter id="chB68"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" /></filter>
    </defs>
  </svg>
);

// ---- F22 2.5D layer: pre-split bg (inpainted plate) + fg (person/phone matte) ----
// PHASE 69 MO1: per-layer velocity -> directional blur (bg and fg have DIFFERENT parallax
// velocities); central difference over the precomputed transform arrays; face-at-rest /
// sub-3px/f motion NEVER blurred.
const f22LayerVel = (arr: any[], f: number, ax: number, ay: number) => {
  const i0 = Math.max(0, f - 1), i1 = Math.min(arr.length - 1, f + 1);
  const a = arr[i0], b = arr[i1];
  const n = Math.max(1, i1 - i0);
  // velocity measured at the fastest visible edge (zoom moves edges, not the anchor):
  const dx = (b.tx - a.tx) / n + ((b.s - a.s) / n) * (720 - ax);
  const dy = (b.ty - a.ty) / n + ((b.s - a.s) / n) * (1280 - ay);
  return dirBlur(dx, dy);
};
const F22Layer: React.FC<{ comp: number }> = ({ comp }) => {
  const w = f22win(comp)!;
  const f = comp - w.comp_from;
  const srcFrame = w.src_from + f;
  const pad = (n: number) => String(n).padStart(4, "0");
  const tb = f22t(w, "bg", comp);
  const tf = f22t(w, "fg", comp);
  const blurB = f22LayerVel(w.bg, f, tb.ax, tb.ay);
  const blurF = f22LayerVel(w.fg, f, tf.ax, tf.ay);
  const ab = aberrAmt(comp);
  const off = 1.5 * ab; // V4: offset <=1.5px <= 2px cap
  const style = (t: typeof tb): React.CSSProperties => ({
    position: "absolute", width: 720, height: 1280,
    transform: tstr(t), transformOrigin: `${t.ax}px ${t.ay}px`, willChange: "transform",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <DirWrap blur={blurB} w={720} h={1280}>
        <Img src={staticFile(`f22/${w.tag}/bg_${pad(srcFrame)}.jpg`)} style={style(tb)} />
      </DirWrap>
      <DirWrap blur={blurF} w={720} h={1280}>
        <Img src={staticFile(`f22/${w.tag}/fg_${pad(srcFrame)}.png`)} style={style(tf)} />
      </DirWrap>
      {ab > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <Img src={staticFile(`f22/${w.tag}/bg_${pad(srcFrame)}.jpg`)} style={{
            ...style(tb), filter: "url(#chR68)", mixBlendMode: "screen", opacity: 0.38 * ab,
            transform: `${tstr(tb)} translateX(${off.toFixed(2)}px)`,
          }} />
          <Img src={staticFile(`f22/${w.tag}/bg_${pad(srcFrame)}.jpg`)} style={{
            ...style(tb), filter: "url(#chB68)", mixBlendMode: "screen", opacity: 0.38 * ab,
            transform: `${tstr(tb)} translateX(${(-off).toFixed(2)}px)`,
          }} />
          <Img src={staticFile(`f22/${w.tag}/fg_${pad(srcFrame)}.png`)} style={{
            ...style(tf), filter: "url(#chR68)", mixBlendMode: "screen", opacity: 0.30 * ab,
            transform: `${tstr(tf)} translateX(${off.toFixed(2)}px)`,
          }} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---- fg-follow wrapper: overlay annotations glued to the fg layer during F22 windows ----
const F22FgFollow: React.FC<{ compFrom: number; children: React.ReactNode }> =
  ({ compFrom, children }) => {
    const f = useCurrentFrame();
    const comp = compFrom + f;
    const w = f22win(comp);
    if (!w) return <AbsoluteFill>{children}</AbsoluteFill>;
    const t = f22t(w, "fg", comp);
    return (
      <AbsoluteFill
        style={{
          transform: tstr(t), transformOrigin: `${t.ax}px ${t.ay}px`, willChange: "transform",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  };

export const makeEvent69 = (edlData: any): React.FC => {
  const EDL = edlData as any;
  const CR = EDL.creative;
  // PHASE 70 N2 verdict fix (owner R3): phone mask-wipe@164 -> whip@164 (dir 1, dur 6 = same
  // grammar as whip-931/1623, scale-compensated + MO1 directional blur + V4 aberration).
  // The shared v57.1 EDL file stays untouched (v66/v68 baseline lock); override scoped to
  // Event69A only. Frames affected: 164-171 (whip 164-169 + mask-wipe overlay removal 164-171).
  CR.transitions = (CR.transitions as any[]).map((t: any) =>
    t.type === "mask_wipe" && t.from === 164
      ? { type: "whip", from: 164, dur: 6, dir: 1,
          note: "v70 N2 (owner R3): phone mask-wipe -> whip at demo enter" }
      : t);
  const MAIN_FROM = EDL.main.from as number;
  const SRC_LAST = (EDL.main.dur as number) - 1;
  const MAX_TOTAL = CR.max_total_scale as number;

  // ---- C2/C4 scene transform: pure function of the COMP frame (v57.1 verbatim) ----
  const sceneTransform = (comp: number) => {
    const sec =
      CR.sections.find((s: any) => comp >= s.from && comp < s.to) ||
      CR.sections[CR.sections.length - 1];
    const ramp = CR.drift_ramp_f as number;
    const prog = Math.min(1, Math.max(0, (comp - sec.from) / ramp));
    const drift = 1 + (sec.drift - 1) * prog;
    // punch env: <=6f snap in, eased-out decay (per punch spec)
    let punchS = 1;
    for (const p of CR.punches as any[]) {
      if (comp >= p.at) {
        const rise = interpolate(comp, [p.at, p.at + p.in_f], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        const decay = interpolate(comp, [p.at + p.in_f, p.at + p.in_f + p.decay_f], [1, 0], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        punchS *= 1 + p.peak * rise * decay;
      }
    }
    let scale = Math.min(drift * punchS, MAX_TOTAL);
    // micro-pan: alternates L/R per section, amplitude ramps with drift (no edge gaps)
    const panAmp = (CR.pan_amp as number) * Math.min(1, (scale - 1) / 0.03);
    let tx = (sec.pan as number) * panAmp;
    let blur = 0;
    for (const t of CR.transitions as any[]) {
      if (t.type === "whip" && comp >= t.from && comp < t.from + t.dur) {
        const env = interpolate(comp, [t.from, t.from + 2, t.from + t.dur], [0, 1, 0], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        const wx = (t.dir as number) * 18 * env;
        scale *= 1 + (2 * Math.abs(wx)) / 720; // edge-gap compensation
        tx += wx;
        blur = Math.max(blur, 4 * env);
      }
      if (t.type === "blur_dip" && comp >= t.from && comp < t.from + t.dur) {
        blur = Math.max(blur, 7 * interpolate(comp, [t.from, t.from + 3, t.from + t.dur], [0, 1, 0], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        }));
      }
    }
    return { scale, tx, blur, anchor: CR.anchor as number[] };
  };

  const SceneWrap: React.FC<{ compFrom: number; children: React.ReactNode }> =
    ({ compFrom, children }) => {
      const f = useCurrentFrame();
      const comp = compFrom + f;
      const t = sceneTransform(comp);
      // PHASE 69 MO1: whip motion -> directional velocity blur (replaces uniform whip blur;
      // blur_dip keeps the uniform dip look - it is a locked transition, not motion blur).
      // GATED to whip windows ONLY (MO1 scope: F22 moves + whips; punches/pan resets on
      // static content are NOT motion - face-at-rest must never blur).
      const whip = (CR.transitions as any[]).find(
        (tt) => tt.type === "whip" && comp >= tt.from && comp < tt.from + tt.dur
      );
      let db: { id: string; angle: number } | null = null;
      if (whip) {
        const tPrev = sceneTransform(comp - 1);
        const tNext = sceneTransform(comp + 1);
        const n = 2;
        const dsx = ((tNext.scale - tPrev.scale) / n) * (720 - t.anchor[0]);
        const dsy = ((tNext.scale - tPrev.scale) / n) * (1280 - t.anchor[1]);
        db = dirBlur((tNext.tx - tPrev.tx) / n + dsx, dsy);
      }
      const inner = (
        <AbsoluteFill
          style={{
            transform: `translate(${t.tx.toFixed(2)}px, 0px) scale(${t.scale.toFixed(4)})`,
            transformOrigin: `${t.anchor[0]}px ${t.anchor[1]}px`,
            filter: !db && t.blur > 0.05 ? `blur(${t.blur.toFixed(2)}px)` : undefined,
            willChange: "transform",
          }}
        >
          {children}
        </AbsoluteFill>
      );
      return <DirWrap blur={db} w={720} h={1280}>{inner}</DirWrap>;
    };

  // ---- screen insert overlay (D1, verbatim from v57) ----
  const QUAD = (EDL.screen.quad_inset as number[][]).map((p) => `${p[0]},${p[1]}`).join(" ");
  const InsertOverlayInner: React.FC<{ insertFrom: number }> = ({ insertFrom }) => {
    return (
      <AbsoluteFill style={{ opacity: 1 }}>
        <div
          style={{
            position: "absolute", left: 0, top: 0, width: EDL.screen.insert_size[0],
            height: EDL.screen.insert_size[1], transformOrigin: "0 0",
            transform: `matrix3d(${(EDL.screen.matrix3d as number[]).join(",")})`,
          }}
        >
          <OffthreadVideo src={INSERT} startFrom={insertFrom} />
        </div>
        <svg viewBox="0 0 720 1280" style={{ position: "absolute", width: "100%", height: "100%" }}>
          <defs>
            <filter id="scr57glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <polygon points={QUAD} fill="none" stroke={ACCENT} strokeWidth={5} opacity={0.28}
                   filter="url(#scr57glow)" />
          <polygon points={QUAD} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.2} />
        </svg>
      </AbsoluteFill>
    );
  };

  // ---- date tape (D1, verbatim; scales with the phone inside the scene wrapper) ----
  const TapeInner: React.FC = () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const dur = (EDL.screen.tape.to as number) - (EDL.screen.tape.from as number);
    const pop = spring({ frame: f, fps, config: { damping: 200, mass: 0.6 } });
    const op = interpolate(f, [0, 5, dur - 5, dur], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ opacity: op, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", left: (EDL.screen.tape.pos as number[])[0],
          top: (EDL.screen.tape.pos as number[])[1],
          transform: `scale(${0.9 + 0.1 * pop})`,
          border: `1px solid ${ACCENT}`, borderRadius: 10, padding: "4px 12px",
          background: "rgba(10,10,12,0.72)", textAlign: "center", boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
        }}>
          <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 19, color: "#FFFFFF", letterSpacing: 1.5, ...Shadow }}>
            {EDL.screen.tape.text as string}
          </div>
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 11, color: ACCENT, letterSpacing: 3, marginTop: 1 }}>
            {EDL.screen.tape.sub as string}
          </div>
        </div>
        <svg viewBox="0 0 720 1280" style={{ position: "absolute", width: "100%", height: "100%" }}>
          <line x1={330} y1={800} x2={430} y2={665} stroke={ACCENT} strokeWidth={1.5} opacity={0.85} />
          <circle cx={430} cy={665} r={4} fill={ACCENT} opacity={0.9} />
        </svg>
      </AbsoluteFill>
    );
  };

  // ---- D5 cold open (kept): replay + plate; scene layer now carries the HOOK drift ----
  const ColdOpenInner: React.FC = () => {
    const f = useCurrentFrame();
    const dur = EDL.cold_open_dur as number;
    const op = interpolate(f, [0, 4, dur - 8, dur - 1], [0, 1, 1, 0.85], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill>
        <SceneWrap compFrom={0}>
          <OffthreadVideo src={VIDEO} startFrom={EDL.hook.src_first} />
          <InsertOverlayInner insertFrom={0} />
        </SceneWrap>
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", opacity: op }}>
          <div style={{ ...Plate, marginTop: (EDL.hook.plate_top as number), textAlign: "center" }}>
            <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 44, lineHeight: "52px", color: "#FFFFFF", letterSpacing: 2, ...Shadow }}>
              {EDL.hook.title as string}
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, lineHeight: "30px", color: "#C8CDD4", letterSpacing: 3, marginTop: 6, textTransform: "uppercase", ...Shadow }}>
              {EDL.hook.sub as string}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };
  const ColdOpen: React.FC = () => (
    <Sequence from={0} durationInFrames={EDL.cold_open_dur}>
      <ColdOpenInner />
    </Sequence>
  );

  // ---- body: F22 hero-move branch swaps the plain video for the depth-split layer ----
  const MainInner: React.FC = () => {
    const local = useCurrentFrame();
    const comp = local + MAIN_FROM;
    const inF22 = f22win(comp) !== undefined;
    const ab = aberrAmt(comp); // whip windows (931/1623) live in the plain-video branch
    const vid = <OffthreadVideo src={VIDEO} startFrom={0} />;
    return (
      <AbsoluteFill>
        {inF22 ? <F22Layer comp={comp} />
          : local <= SRC_LAST
            ? (ab > 0.01 ? (
              <AbsoluteFill>
                {vid}
                <AbsoluteFill style={{ pointerEvents: "none" }}>
                  <OffthreadVideo src={VIDEO} startFrom={0} style={{
                    filter: "url(#chR68)", mixBlendMode: "screen", opacity: 0.38 * ab,
                    transform: `translateX(${(1.5 * ab).toFixed(2)}px)`,
                  }} />
                  <OffthreadVideo src={VIDEO} startFrom={0} style={{
                    filter: "url(#chB68)", mixBlendMode: "screen", opacity: 0.38 * ab,
                    transform: `translateX(${(-1.5 * ab).toFixed(2)}px)`,
                  }} />
                </AbsoluteFill>
              </AbsoluteFill>
            ) : vid)
            : <FreezeFrame />}
      </AbsoluteFill>
    );
  };
  const FreezeFrame: React.FC = () => {
    return (
      <AbsoluteFill>
        <OffthreadVideo src={VIDEO} startFrom={SRC_LAST} />
      </AbsoluteFill>
    );
  };
  const Main: React.FC = () => (
    <Sequence from={MAIN_FROM} durationInFrames={EDL.main.dur}>
      <SceneWrap compFrom={MAIN_FROM}>
        <MainInner />
      </SceneWrap>
    </Sequence>
  );

  const ScreenBody: React.FC = () => (
    <Sequence from={(EDL.screen.body as any).from} durationInFrames={(EDL.screen.body as any).dur}>
      <SceneWrap compFrom={(EDL.screen.body as any).from}>
        <InsertOverlayInner insertFrom={0} />
      </SceneWrap>
    </Sequence>
  );
  const Tape: React.FC = () => (
    <Sequence from={(EDL.screen.tape as any).from} durationInFrames={(EDL.screen.tape.to as number) - (EDL.screen.tape.from as number)}>
      <SceneWrap compFrom={(EDL.screen.tape as any).from}>
        <TapeInner />
      </SceneWrap>
    </Sequence>
  );

  // ---- captions (D4 verbatim + PHASE 68 kinetic spans; fixed comp space - never zoomed) ----
  const CaptionInner: React.FC<{ cue: any }> = ({ cue }) => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const comp = f + (cue.f_from as number);
    const dur = cue.f_to - cue.f_from;
    const op = interpolate(f, [0, 5, dur - 5, dur], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    const words = String(cue.text).split(" ");
    const fs = fitFont(String(cue.text));
    return (
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", opacity: op }}>
        <div style={{ ...Plate, marginTop: cue.plate_top as number, maxWidth: 640, textAlign: "center" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: fs, lineHeight: 1.18, color: "#FFFFFF", ...Shadow }}>
            {(cue.words as any[]).map((w, i) => {
              const active = comp >= w.f_from && comp < w.f_to;
              const style: React.CSSProperties = active
                ? { color: ACCENT, textShadow: "0 2px 18px rgba(0,0,0,0.75), 0 0 6px rgba(0,0,0,0.45)" }
                : {};
              const kin = active ? kineticStyle(String(w.w), comp - w.f_from - kinShift(String(w.w)), fps) : null;
              if (kin) {
                return (
                  <span key={i} style={{ ...style, ...kin }}>
                    {w.w}{i < words.length - 1 ? " " : ""}
                  </span>
                );
              }
              return <span key={i} style={style}>{w.w}{i < words.length - 1 ? " " : ""}</span>;
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  };

  // ---- D2 gesture-sync height lines (v57.1 verbatim + F22 fg-follow) ----
  const HeightLine: React.FC<{ frac: number | undefined; label: string; x0: number; width: number; popFrom: number }> =
    ({ frac, label, x0, width, popFrom }) => {
      const f = useCurrentFrame();
      const { fps } = useVideoConfig();
      if (frac === undefined) return null;
      const pop = spring({ frame: Math.max(0, f - popFrom), fps, config: { damping: 200, mass: 0.6 } });
      const py = frac * 1280;
      return (
        <div style={{ position: "absolute", left: x0, top: py - 10, width, opacity: Math.min(1, pop) }}>
          <div style={{ height: 3, width: width * Math.min(1, pop), background: ACCENT, borderRadius: 2,
                        boxShadow: "0 0 12px rgba(232,131,58,0.55)" }} />
          <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 19, color: ACCENT, letterSpacing: 2,
                        marginTop: 5, marginLeft: 2, textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>
            {label}
          </div>
        </div>
      );
    };

  const GesturesInner: React.FC<{ g: any; two: boolean }> = ({ g, two }) => {
    const f = useCurrentFrame();
    const comp = f + (g.from as number);
    const pop0 = 0;
    const pop1 = two ? ((g.pop_onsets as number[])[1] - (g.from as number)) : 0;
    if (two) {
      const L = (g.left as Record<string, number>)[String(comp)];
      const R = (g.right as Record<string, number>)[String(comp)];
      return (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <HeightLine frac={L} label={(g.labels as string[])[0]} x0={60} width={230} popFrom={pop0} />
          <HeightLine frac={R} label={(g.labels as string[])[1]} x0={430} width={230} popFrom={pop1} />
        </AbsoluteFill>
      );
    }
    const Y = (g.series as Record<string, number>)[String(comp)];
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <HeightLine frac={Y} label={g.label as string} x0={90} width={250} popFrom={pop0} />
      </AbsoluteFill>
    );
  };
  const Gestures: React.FC<{ g: any; two: boolean }> = ({ g, two }) => (
    <Sequence from={g.from} durationInFrames={(g.to as number) - (g.from as number)}>
      <SceneWrap compFrom={g.from}>
        <F22FgFollow compFrom={g.from}>
          <GesturesInner g={g} two={two} />
        </F22FgFollow>
      </SceneWrap>
    </Sequence>
  );

  // ---- C3 card drops (transcript-fragment note cards; fixed comp space) ----
  const CardInner: React.FC<{ card: any }> = ({ card }) => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const dur = (card.to as number) - (card.from as number);
    const pop = spring({ frame: f, fps, config: { damping: 12, mass: 0.9, stiffness: 200 } });
    const outT = interpolate(f, [dur - 10, dur], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    const flyX = card.side === "R" ? 90 : -90;
    const op = interpolate(f, [0, 4, dur - 8, dur], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    const [x0, y0, x1] = card.bbox as number[];
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
        <div style={{
          position: "absolute", left: x0, top: y0, width: x1 - x0,
          transform: `translateX(${flyX * outT}px) rotate(${card.tilt}deg) scale(${0.7 + 0.3 * Math.min(1, pop)})`,
          transformOrigin: "center", opacity: Math.min(1, pop),
          border: `2px solid ${ACCENT}`, borderRadius: 14,
          background: "rgba(10,10,12,0.72)", padding: "12px 17px", textAlign: "center",
          boxShadow: "0 6px 22px rgba(0,0,0,0.45), 0 0 18px rgba(232,131,58,0.25)",
        }}>
          {(card.fit.lines as string[]).map((ln, i) => (
            <div key={i} style={{ fontFamily: INTER, fontWeight: 900, fontSize: card.fit.size,
                                  color: "#FFFFFF", letterSpacing: 1.2, lineHeight: 1.25, ...Shadow }}>
              {ln}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  };
  const Card: React.FC<{ card: any }> = ({ card }) => (
    <Sequence from={card.from} durationInFrames={card.to - card.from}>
      <CardInner card={card} />
    </Sequence>
  );

  // ---- C4 mask-wipe via phone screen (the screen shape crosses the frame) ----
  const MaskWipe: React.FC<{ t: any }> = ({ t }) => {
    const f = useCurrentFrame();
    const dur = t.dur as number;
    const x = interpolate(f, [0, dur], t.dir === 1 ? [-420, 1140] : [1140, -420], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{
          position: "absolute", left: x - 170, top: 300, width: 340, height: 680, borderRadius: 48,
          background: "linear-gradient(105deg, rgba(16,16,20,0.92) 0%, rgba(30,26,24,0.88) 55%, rgba(10,10,12,0.92) 100%)",
          border: `3px solid ${ACCENT}`, transform: `rotate(${12 * ((t.dir as number) || 1)}deg)`,
          boxShadow: "0 0 42px rgba(232,131,58,0.35), 0 18px 60px rgba(0,0,0,0.45)",
          opacity: 0.96,
        }} />
      </AbsoluteFill>
    );
  };

  // ---- D7 end card + PHASE 68 T10 typewriter (quote-closer; text/fit UNTOUCHED) ----
  const EndCardInner: React.FC = () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const op = interpolate(f, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fit = CR.end_fit;
    const full = String(fit.lines[0]);
    // T10: reveal counts non-space glyphs; spaces co-reveal with the next glyph.
    const glyphs = full.split("");
    const nonSpaceIdx = glyphs.map((ch, i) => (ch !== " " ? i : -1)).filter((i) => i >= 0);
    const nGlyph = nonSpaceIdx.length;
    const rate = 1.45; // frames per glyph (0.0604 s/glyph; deviation from 0.08 logged)
    const lastIdx = nGlyph <= 1 ? 0 : nonSpaceIdx[Math.min(nGlyph - 1, Math.floor(f / rate))];
    const done = f >= Math.round((nGlyph - 1) * rate);
    const typing = !done;
    const pop = spring({ frame: Math.max(0, f - Math.round(lastIdx * rate)), fps,
                         config: { damping: 12, mass: 0.5, stiffness: 300 } });
    const cursorOn = typing || f % 24 < 10;
    const cursorOp = done ? interpolate(f, [Math.round((nGlyph - 1) * rate) + 30,
                                            Math.round((nGlyph - 1) * rate) + 44], [1, 0], {
                          extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
    // PHASE 69 TX1: final-glyph pop = bounce (1.0 -> 1.08 -> 1.0 over 0.3s, K2/K3 caps).
    // FIX: the reveal schedule indexes NON-SPACE glyphs (floor(f/rate) -> nonSpaceIdx), so the
    // pop base must use the glyph's non-space ordinal. (v68's lastPop base used the raw char
    // index -> shifted +8f -> the pop never fired; found by the v69 zoned-diff assert, fixed here.)
    const ord = nonSpaceIdx.indexOf(lastIdx);
    const bAt = f - Math.round(ord * rate);
    const bAnim = animStyle("bounce", Math.max(0, bAt), 8, fps);
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: op }}>
          <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: fit.size, color: "#FFFFFF",
                        letterSpacing: 0.4, textAlign: "center", lineHeight: 1.5, maxWidth: 664, ...Shadow }}>
            {glyphs.map((ch, i) => {
              if (i > lastIdx) return null;
              const isLast = i === lastIdx;
              const finalOnly = ord === nGlyph - 1;   // bounce ONLY the last glyph of the line
              const style: React.CSSProperties = isLast && finalOnly && bAt >= 0 && bAt < 8
                ? { display: "inline-block", transform: bAnim.transform, transformOrigin: "50% 50%" }
                : {};
              return <span key={i} style={style}>{ch === " " ? "\u00A0" : ch}</span>;
            })}
            {cursorOn && (
              <span style={{
                display: "inline-block", width: 2, height: fit.size * 0.92,
                background: ACCENT, marginLeft: 3, verticalAlign: "-0.12em", opacity: cursorOp,
              }} />
            )}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };
  const EndCard: React.FC = () => (
    <Sequence from={(EDL.end_card.from as number)} durationInFrames={(EDL.end_card.dur as number)}>
      <EndCardInner />
    </Sequence>
  );

  // ---- PHASE 68 V1: film grain (tech-demo ON, opacity 0.05 <= R6 cap 0.06) ----
  const Grain: React.FC = () => {
    const f = useCurrentFrame();
    const tile = f % 3;
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Img src={staticFile(`fx/grain_${tile}.png`)} style={{
          width: 720, height: 1280, objectFit: "cover",
          opacity: 0.05, mixBlendMode: "overlay",
        }} />
      </AbsoluteFill>
    );
  };

  const FadeOut: React.FC = () => {
    const f = useCurrentFrame();
    const { start, end } = EDL.fade_to_black;
    const op = interpolate(f, [start, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (f < start) return null;
    return <AbsoluteFill style={{ backgroundColor: "#000", opacity: op }} />;
  };

  // ---- PHASE 68 M9 mind-map (trigger EVALUATED and FIRED: causal chain in solution section;
  // M9.4 tech-demo ENABLED. One map, comp 1284-1468 (card-free right rail; face-safe x>=456;
  // above caption band 663; B8: map = the single right-rail element in its window).
  // M9.3: center node spring_pop; 3 branch nodes stagger 0.6s (14f); bezier connectors with
  // stroke-dash animation; rounded rects; genre accent; text transcript-derived, auto-fit PL9.
  const MM_FROM = 1284;
  const MM_DUR = 184;
  const MM_NODES = [
    { x: 456, y: 150, w: 236, lines: ["POSTING PACE"], size: 24, center: true },
    { x: 456, y: 258, w: 236, lines: ["TOO MANY", "→ LESS VIEWS"], size: 19, center: false },
    { x: 456, y: 366, w: 236, lines: ["EVERY DAY", "→ OWN LIFETIME"], size: 19, center: false },
    { x: 456, y: 474, w: 236, lines: ["IG = DAILY", "VLOGGING HOME"], size: 19, center: false },
  ];
  const MindMap: React.FC = () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const op = interpolate(f, [0, 4, MM_DUR - 16, MM_DUR], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
        <svg viewBox="0 0 720 1280" style={{ position: "absolute", width: "100%", height: "100%" }}>
          {[1, 2, 3].map((bi) => {
            const t0 = 8 + (bi - 1) * 14;
            const prog = interpolate(f, [t0, t0 + 22], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
            });
            const n = MM_NODES[bi];
            const sx = 574, sy = 210;               // center-node bottom anchor
            const ex = n.x + n.w / 2, ey = n.y - 4; // branch top anchor
            const mx = (sx + ex) / 2 + (bi === 2 ? 0 : 26 * (bi - 2));
            const my = (sy + ey) / 2;
            const dash = 260 * prog;
            return (
              <path key={bi}
                d={`M ${sx} ${sy} C ${mx} ${my + 18}, ${mx} ${my - 18}, ${ex} ${ey}`}
                fill="none" stroke={ACCENT} strokeWidth={2} opacity={0.8}
                strokeDasharray={`${dash.toFixed(1)} 400`} strokeLinecap="round" />
            );
          })}
        </svg>
        {MM_NODES.map((n, i) => {
          const t0 = n.center ? 0 : 8 + (i - 1) * 14;
          // PHASE 69 TX1: center node entrance = elastic (library); branches keep spring.
          const el = n.center ? animStyle("elastic", Math.max(0, f - t0), MM_DUR, fps) : null;
          const pop = n.center ? 1
            : spring({ frame: Math.max(0, f - t0), fps, config: { damping: 12, mass: 0.8, stiffness: 180 } });
          if (f < t0) return null;
          return (
            <div key={i} style={{
              position: "absolute", left: n.x, top: n.y, width: n.w,
              transform: n.center ? el!.transform : `scale(${(0.7 + 0.3 * Math.min(1, pop)).toFixed(3)})`,
              transformOrigin: "center", opacity: n.center ? el!.opacity! : Math.min(1, pop),
              border: `2px solid ${ACCENT}`, borderRadius: 14,
              background: n.center ? "rgba(232,131,58,0.16)" : "rgba(10,10,12,0.74)",
              padding: "10px 14px", textAlign: "center",
              boxShadow: "0 6px 22px rgba(0,0,0,0.45), 0 0 18px rgba(232,131,58,0.22)",
            }}>
              {n.lines.map((ln, j) => (
                <div key={j} style={{ fontFamily: INTER, fontWeight: 900, fontSize: n.size,
                                      color: n.center ? ACCENT : "#FFFFFF", letterSpacing: 1,
                                      lineHeight: 1.22, ...Shadow }}>
                  {ln}
                </div>
              ))}
            </div>
          );
        })}
      </AbsoluteFill>
    );
  };

  const Event69: React.FC = () => {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <style>{FONT_FACES}</style>
        <ChannelFilters />
        <DirDefs />
        <ColdOpen />
        <Main />
        <ScreenBody />
        <Tape />
        {(EDL.captions as any[]).map((c, i) => (
          <Sequence key={`c${i}`} from={c.f_from} durationInFrames={c.f_to - c.f_from}>
            <CaptionInner cue={c} />
          </Sequence>
        ))}
        <Gestures g={(EDL.gestures as any).W1} two={false} />
        <Gestures g={(EDL.gestures as any).W2} two={true} />
        {(CR.cards as any[]).map((card, i) => <Card key={`card${i}`} card={card} />)}
        {(CR.transitions as any[]).filter((t) => t.type === "mask_wipe").map((t, i) => (
          <Sequence key={`mw${i}`} from={t.from} durationInFrames={t.dur}>
            <MaskWipe t={t} />
          </Sequence>
        ))}
        <Sequence from={MM_FROM} durationInFrames={MM_DUR}>
          <MindMap />
        </Sequence>
        <Grain />
        <FadeOut />
        <EndCard />
      </AbsoluteFill>
    );
  };
  return Event69;
};
