// PHASE 66 - v66: tech/screen-demo REAL master = v57.1 proven recipe + F22 2.5D hero moves.
// Base: components/p58-render/Event571.tsx (v57.1, owner-approved) — D1 insert, D2 gesture lines,
// captions, hook plate, C2 zoom grammar, C3 cards, C4 transitions, P5/PL9 end card ALL VERBATIM.
// NEW: F22 camera-move LAYER (owner Phase 66 mandate; OpenHiggsfield REJECTED-logged, Blender
// FROZEN, zero paid API):
//   M1 counter-zoom dolly  comp 200-290 — bg compresses (scale+push), SUBJECT LOCKED (fg identity
//      -> the D1 screen insert + tape stay pixel-glued to the phone; DEMO drift=1.0).
//   M3 crash-zoom snap     comp 536-586 — 6f snap on word 'drop,' (comp 558) + eased decay +
//      settle; depth-split fg/bg so the crash reads 2.5D; W1 gesture line follows fg.
//   M2 orbit-parallax      comp 848-924 — 12-20deg-EQUIVALENT: depth-split differential translate
//      (+24px peak @720w) + 1.2deg canvas orbit, settle by last frame; W2 lines follow fg.
// Fidelity tier: EXACT-2.5D (rembg u2net_human_seg matte + cv2 TELEA bg inpaint; real depth split,
// not volumetric — never claimed as 3D). Transform curves precomputed + asserted in
// scripts/p66/build_f22_assets.py: per-frame coverage (B6 no-letterbox by construction), seamless
// envelope ends, C2 face-scale clamp respected (fg total <= 1.188 incl. grammar drift <= 1.20).
// Captions/cards/end card: fixed comp space, never zoomed (B1/B2/B8 untouched by F22).
// ENGINE LOCK: Remotion 4.0.547 local ONLY; ffmpeg = mux/measure only.
import React from "react";
import {
  AbsoluteFill, OffthreadVideo, Sequence, Img, spring, staticFile, useCurrentFrame,
  useVideoConfig, interpolate, Easing,
} from "remotion";
import { INTER, FONT_FACES } from "./theme45";
import f22manifest from "./f22_manifest.json";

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

// ---- F22 2.5D layer: pre-split bg (inpainted plate) + fg (person/phone matte) ----
const F22Layer: React.FC<{ comp: number }> = ({ comp }) => {
  const w = f22win(comp)!;
  const f = comp - w.comp_from;
  const srcFrame = w.src_from + f;
  const pad = (n: number) => String(n).padStart(4, "0");
  const tb = f22t(w, "bg", comp);
  const tf = f22t(w, "fg", comp);
  const style = (t: typeof tb): React.CSSProperties => ({
    position: "absolute", width: 720, height: 1280,
    transform: tstr(t), transformOrigin: `${t.ax}px ${t.ay}px`, willChange: "transform",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Img src={staticFile(`f22/${w.tag}/bg_${pad(srcFrame)}.jpg`)} style={style(tb)} />
      <Img src={staticFile(`f22/${w.tag}/fg_${pad(srcFrame)}.png`)} style={style(tf)} />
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

export const makeEvent66 = (edlData: any): React.FC => {
  const EDL = edlData as any;
  const CR = EDL.creative;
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
      const t = sceneTransform(compFrom + f);
      return (
        <AbsoluteFill
          style={{
            transform: `translate(${t.tx.toFixed(2)}px, 0px) scale(${t.scale.toFixed(4)})`,
            transformOrigin: `${t.anchor[0]}px ${t.anchor[1]}px`,
            filter: t.blur > 0.05 ? `blur(${t.blur.toFixed(2)}px)` : undefined,
            willChange: "transform",
          }}
        >
          {children}
        </AbsoluteFill>
      );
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
    const vid = <OffthreadVideo src={VIDEO} startFrom={0} />;
    return (
      <AbsoluteFill>
        {inF22 ? <F22Layer comp={comp} /> : local <= SRC_LAST ? vid : <FreezeFrame />}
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

  // ---- captions (D4, verbatim; fixed comp space - never zoomed) ----
  const CaptionInner: React.FC<{ cue: any }> = ({ cue }) => {
    const f = useCurrentFrame();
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

  // ---- D7 end card with P5/PL9 measured auto-fit (PIL textbbox rule baked in the EDL) ----
  const EndCardInner: React.FC = () => {
    const f = useCurrentFrame();
    const op = interpolate(f, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fit = CR.end_fit;
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: op }}>
          <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: fit.size, color: "#FFFFFF",
                        letterSpacing: 0.4, textAlign: "center", lineHeight: 1.5, maxWidth: 664, ...Shadow }}>
            {fit.mode === "single"
              ? fit.lines[0]
              : fit.lines.map((ln: string, i: number) => <div key={i}>{ln}</div>)}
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

  const FadeOut: React.FC = () => {
    const f = useCurrentFrame();
    const { start, end } = EDL.fade_to_black;
    const op = interpolate(f, [start, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (f < start) return null;
    return <AbsoluteFill style={{ backgroundColor: "#000", opacity: op }} />;
  };

  const Event66: React.FC = () => {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <style>{FONT_FACES}</style>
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
        <FadeOut />
        <EndCard />
      </AbsoluteFill>
    );
  };
  return Event66;
};
