// PHASE 56 - v56: v37-clean EVENT variant factory (EDIT#5, multi-cam award-stage interview).
// makeEvent(edl) -> composition component; A and B wrappers bind their own EDL json.
// Owner PREF-UI: Q1=4 several (strictest safe zones) | Q2=6 AUTO -> gate A 9.0 (B built too)
//   | Q3=2 SOFT BED | Q4=1 as-heard captions.
// Grammar (R3 event): v53 dark rounded plates in measured band y810-989 (chin p95 0.613),
//   karaoke RED #E02020 accent (matches tie), hook = strongest single-shot quote replay as
//   ONE plate BELOW face (96f full-quote; R3 cap-override logged), <=2 dim-40% slams on key
//   lines, 1.0->1.08 punch-ins on the 4 non-A-cam cutaway shots only, NO lower-thirds/names
//   (R2), no pseudo-UI beyond transcript-backed stat overlays (variant B only).
// Variant B = A + F20 S8-style opaque stat overlays (36/15/2, transcript-only labels).
// FRAME-CONTEXT RULE (Ph52): useCurrentFrame() inside Sequence children only.
// ENGINE LOCK: Remotion 4.0.547 local ONLY; ffmpeg = mux/measure only.
import React from "react";
import {
  AbsoluteFill, Freeze, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame,
  useVideoConfig, interpolate,
} from "remotion";
import { INTER, FONT_FACES } from "./theme45";

const RED = "#E02020";
const VIDEO = staticFile("media/interview56_source.mp4");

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

export const makeEvent = (edlData: any): React.FC => {
  const EDL = edlData as any;
  const MAIN_FROM = EDL.main.from as number;

  const ColdOpenInner: React.FC = () => {
    const f = useCurrentFrame();
    const dur = EDL.cold_open.dur as number;
    const op = interpolate(f, [0, 4, dur - 8, dur - 1], [0, 1, 1, 0.85], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill>
        <OffthreadVideo src={VIDEO} startFrom={EDL.cold_open.src_frame} />
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", opacity: op }}>
          <div style={{ ...Plate, marginTop: EDL.caption_band.top - 4, textAlign: "center" }}>
            <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 40, lineHeight: "48px", color: "#FFFFFF", letterSpacing: 1, ...Shadow }}>
              {(EDL.cold_open.title_lines as string[]).map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };
  const ColdOpen: React.FC = () => (
    <Sequence from={0} durationInFrames={EDL.cold_open.dur}>
      <ColdOpenInner />
    </Sequence>
  );

  const MAIN_DUR = (EDL.end_card.from as number) - MAIN_FROM;
  const SRC_LAST = (EDL.main.dur as number) - 1;
  const MainInner: React.FC = () => {
    const local = useCurrentFrame();
    const vid = <OffthreadVideo src={VIDEO} startFrom={0} />;
    return (
      <AbsoluteFill>
        {local <= SRC_LAST ? vid : <Freeze frame={SRC_LAST}>{vid}</Freeze>}
      </AbsoluteFill>
    );
  };
  const Main: React.FC = () => (
    <Sequence from={MAIN_FROM} durationInFrames={MAIN_DUR}>
      <MainInner />
    </Sequence>
  );

  const PunchInner: React.FC<{ p: any }> = ({ p }) => {
    const local = useCurrentFrame();
    const dur = (p.f_to - p.f_from) as number;
    const s = interpolate(local, [0, dur], [1, p.scale_to], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <div style={{
          transform: `scale(${s})`,
          transformOrigin: `${p.origin[0] * 100}% ${p.origin[1] * 100}%`,
          width: "100%", height: "100%",
        }}>
          <OffthreadVideo src={VIDEO} startFrom={p.shot[0]} />
        </div>
      </AbsoluteFill>
    );
  };
  const Punch: React.FC<{ p: any }> = ({ p }) => (
    <Sequence from={p.f_from} durationInFrames={p.f_to - p.f_from}>
      <PunchInner p={p} />
    </Sequence>
  );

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
        <div style={{ ...Plate, marginTop: EDL.caption_band.top, maxWidth: 640, textAlign: "center" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: fs, lineHeight: 1.18, color: "#FFFFFF", ...Shadow }}>
            {(cue.words as any[]).map((w, i) => {
              const active = comp >= w.f_from && comp < w.f_to;
              const style: React.CSSProperties = active
                ? { color: RED, textShadow: "0 2px 18px rgba(0,0,0,0.75), 0 0 6px rgba(0,0,0,0.45)" }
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

  const SlamInner: React.FC<{ s: any }> = ({ s }) => {
    const f = useCurrentFrame();
    const dur = s.f_to - s.f_from;
    const fade = s.fade as number;
    const op = interpolate(f, [0, fade, dur - fade, dur], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ opacity: op }}>
        <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${s.dim})` }} />
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
          <div style={{ marginTop: EDL.caption_band.top + 6, textAlign: "center", fontFamily: INTER, fontWeight: 900, fontSize: 46, lineHeight: "58px", color: "#FFFFFF", letterSpacing: 1.5, ...Shadow }}>
            {(s.lines as string[]).map((l: string, i: number) => (
              <div key={i}>{l}</div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };
  const Slam: React.FC<{ s: any }> = ({ s }) => (
    <Sequence from={s.f_from} durationInFrames={s.f_to - s.f_from}>
      <SlamInner s={s} />
    </Sequence>
  );

  const StatInner: React.FC<{ st: any }> = ({ st }) => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const dur = st.f_to - st.f_from;
    const pop = spring({ frame: f, fps, config: { damping: 200, mass: 0.6 } });
    const op = interpolate(f, [0, 4, dur - 4, dur], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    const barH = [26, 44, 34, 58];
    return (
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", opacity: op }}>
        <div style={{
          marginTop: EDL.caption_band.top,
          background: "#0A0A10", borderRadius: 18, padding: "18px 34px",
          boxShadow: "0 8px 28px rgba(0,0,0,0.5)", textAlign: "center",
          transform: `scale(${0.92 + 0.08 * pop})`,
          position: "relative", overflow: "hidden", width: 640,
          boxSizing: "border-box",
        }}>
          <div style={{ position: "absolute", bottom: 10, left: 18, display: "flex", gap: 7, alignItems: "flex-end", opacity: 0.5 }}>
            {barH.map((h, i) => (
              <div key={i} style={{ width: 7, height: h, background: "#1E2A3A", borderRadius: 2 }} />
            ))}
          </div>
          <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 76, lineHeight: "84px", color: "#FFFFFF", ...Shadow }}>
            {st.num}
          </div>
          <div style={{ width: 64, height: 4, background: RED, margin: "6px auto 8px", borderRadius: 2 }} />
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 19, letterSpacing: 2.5, color: "#C8CDD4", textTransform: "uppercase" }}>
            {st.label}
          </div>
        </div>
      </AbsoluteFill>
    );
  };

  const FadeOut: React.FC = () => {
    const f = useCurrentFrame();
    const { start, end } = EDL.fade_to_black;
    const op = interpolate(f, [start, end], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    if (f < start) return null;
    return <AbsoluteFill style={{ backgroundColor: "#000", opacity: op }} />;
  };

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
    <Sequence from={EDL.end_card.from} durationInFrames={EDL.end_card.dur}>
      <EndCardInner />
    </Sequence>
  );

  const Event56: React.FC = () => {
    const isB = (EDL.stat_inserts as any[]).length > 0;
    return (
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <style>{FONT_FACES}</style>
        <ColdOpen />
        <Main />
        {(EDL.punches as any[]).map((p, i) => (
          <Sequence key={`p${i}`} from={p.f_from} durationInFrames={p.f_to - p.f_from}>
            <PunchInner p={p} />
          </Sequence>
        ))}
        {(EDL.captions as any[]).map((c, i) => (
          <Sequence key={`c${i}`} from={c.f_from} durationInFrames={c.f_to - c.f_from}>
            <CaptionInner cue={c} />
          </Sequence>
        ))}
        {isB && (EDL.stat_inserts as any[]).map((st, i) => (
          <Sequence key={`st${i}`} from={st.f_from} durationInFrames={st.f_to - st.f_from}>
            <StatInner st={st} />
          </Sequence>
        ))}
        {(EDL.slams as any[]).map((s, i) => (
          <Sequence key={`sl${i}`} from={s.f_from} durationInFrames={s.f_to - s.f_from}>
            <SlamInner s={s} />
          </Sequence>
        ))}
        <FadeOut />
        <EndCard />
      </AbsoluteFill>
    );
  };
  return Event56;
};
