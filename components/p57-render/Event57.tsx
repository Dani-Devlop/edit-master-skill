// PHASE 57 - v57: EDIT#6 F21 tech/screen-demo talking-head (static tripod, studio loft,
// orange phone). Grammar: D1 screen module (corner-pin insert, 1px border + glow, date
// tape), D2 gesture-sync height lines (transcript labels), D3 callouts = 0 (no props named
// in transcript - logged), D4 v53 plates + measured band + dynamic keep-outs (F5 wins),
// D5 hook = phone-reveal 48f + ONE plate (<=2s), D6 subtle bed with HITs (audio mixed
// outside Remotion), D7 transcript-only end card. Accent ORANGE (phone-matched).
// Variant B NOT built: no numbers/specs in transcript (logged in EDL g1.variant_B).
// FRAME-CONTEXT RULE (Ph52): useCurrentFrame() inside Sequence children only.
// ENGINE LOCK: Remotion 4.0.547 local ONLY; ffmpeg = mux/measure only.
import React from "react";
import {
  AbsoluteFill, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame,
  useVideoConfig, interpolate,
} from "remotion";
import { INTER, FONT_FACES } from "./theme45";

const ACCENT = "#E8833A";
const VIDEO = staticFile("media/tech57_source.mp4");
const INSERT = staticFile("media/insert57.mp4");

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

export const makeEvent57 = (edlData: any): React.FC => {
  const EDL = edlData as any;
  const MAIN_FROM = EDL.main.from as number;
  const SRC_LAST = (EDL.main.dur as number) - 1;

  // ---- screen insert overlay (D1): insert video warped onto inset quad ----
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
          {/* OffthreadVideo advances with the local timeline; startFrom stays constant */}
          <OffthreadVideo src={INSERT} startFrom={insertFrom} />
        </div>
        <svg viewBox="0 0 720 1280" style={{ position: "absolute", width: "100%", height: "100%" }}>
          <defs>
            <filter id="scr57glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          {/* subtle orange screen glow */}
          <polygon points={QUAD} fill="none" stroke={ACCENT} strokeWidth={5} opacity={0.28}
                   filter="url(#scr57glow)" />
          {/* 1px inner border */}
          <polygon points={QUAD} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.2} />
        </svg>
      </AbsoluteFill>
    );
  };

  // ---- date tape (D1 callout synced to on-screen date stamp) ----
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
        {/* leader to the on-screen date area */}
        <svg viewBox="0 0 720 1280" style={{ position: "absolute", width: "100%", height: "100%" }}>
          <line x1={330} y1={800} x2={430} y2={665} stroke={ACCENT} strokeWidth={1.5} opacity={0.85} />
          <circle cx={430} cy={665} r={4} fill={ACCENT} opacity={0.9} />
        </svg>
      </AbsoluteFill>
    );
  };

  // ---- D5 cold open: phone-reveal replay + ONE plate (<=2s) ----
  const ColdOpenInner: React.FC = () => {
    const f = useCurrentFrame();
    const dur = EDL.cold_open_dur as number;
    const op = interpolate(f, [0, 4, dur - 8, dur - 1], [0, 1, 1, 0.85], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill>
        <OffthreadVideo src={VIDEO} startFrom={EDL.hook.src_first} />
        <InsertOverlayInner insertFrom={0} />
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

  // ---- body ----
  const MainInner: React.FC = () => {
    const local = useCurrentFrame();
    const vid = <OffthreadVideo src={VIDEO} startFrom={0} />;
    return (
      <AbsoluteFill>
        {local <= SRC_LAST ? vid : <FreezeFrame />}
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
      <MainInner />
    </Sequence>
  );

  // screen module windows
  const ScreenCold: React.FC = () => (
    <Sequence from={0} durationInFrames={EDL.cold_open_dur}>
      <InsertOverlayInner insertFrom={0} />
    </Sequence>
  );
  const ScreenBody: React.FC = () => (
    <Sequence from={(EDL.screen.body as any).from} durationInFrames={(EDL.screen.body as any).dur}>
      <InsertOverlayInner insertFrom={0} />
    </Sequence>
  );
  const Tape: React.FC = () => (
    <Sequence from={(EDL.screen.tape as any).from} durationInFrames={(EDL.screen.tape.to as number) - (EDL.screen.tape.from as number)}>
      <TapeInner />
    </Sequence>
  );

  // ---- captions (D4): v53 plates, dynamic plate_top per cue, karaoke ORANGE ----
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
  const Caption: React.FC<{ cue: any }> = ({ cue }) => (
    <Sequence from={cue.f_from} durationInFrames={cue.f_to - cue.f_from}>
      <CaptionInner cue={cue} />
    </Sequence>
  );

  // ---- D2 gesture-sync height lines ----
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
      <GesturesInner g={g} two={two} />
    </Sequence>
  );

  // ---- D7 end card ----
  const EndCardInner: React.FC = () => {
    const f = useCurrentFrame();
    const op = interpolate(f, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: op }}>
          <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 30, color: "#FFFFFF", letterSpacing: 0.4, maxWidth: 620, whiteSpace: "nowrap", textAlign: "center", ...Shadow }}>
            {EDL.end_card.line as string}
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

  const Event57: React.FC = () => {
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
        <FadeOut />
        <EndCard />
      </AbsoluteFill>
    );
  };
  return Event57;
};
