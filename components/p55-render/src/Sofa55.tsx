// PHASE 55 - v55: v37-clean TALKING-HEAD on the indoor sofa clip (EDIT#4), v53 plate rule.
// Owner decisions: usage intent = multi (R1 only) | variant = A v37-clean (auto gate, fit 8.5)
//   | music = M8 auto (ambient-first, sparse piano accents) | disputed phrase = as ASR heard.
//   A grammar: karaoke dark rounded plates (v53 permanent) in measured band y852-1031,
//   active word in single RED accent (E2-A), pseudo-UI excluded (no list/numbers/promo
//   in transcript — logged). Hook = replay of spoken 'this may be a hot take' (54f <= 2s)
//   as ONE title on a dark plate BELOW the face (face centered: head_top_max 0.479 ->
//   V5-TAPE wins over v52 top-title placement; adaptation logged). ONE emphasis moment
//   (dim 40% + white 900 below face) at 'strike me down...'. End: 0.6s fade -> ONE white
//   line (transcript-only). No punches (no music grid; handheld micro-motion preserved).
// FRAME-CONTEXT RULE (Ph52 lesson): useCurrentFrame() called INSIDE Sequence children only.
// ENGINE LOCK: Remotion 4.0.547 local ONLY; ffmpeg = mux/measure only.
import React from "react";
import {
  AbsoluteFill, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
  interpolate,
} from "remotion";
import edlData from "./sofa55_edl.json";
import { INTER, FONT_FACES } from "./theme45";

const RED = "#E02020"; // single red accent (E2-A spec; existing CAR_RED from proven palette)

const VIDEO = staticFile("media/sofa_source.mp4");
const EDL = edlData as any;
const MAIN_FROM = EDL.main.from as number;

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

// ---------- cold open (title on plate BELOW face — face-safe adaptation) ----------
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
        <div style={{ ...Plate, marginTop: EDL.caption_band.top + 6, textAlign: "center" }}>
          <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 44, lineHeight: "54px", color: "#FFFFFF", letterSpacing: 1, ...Shadow }}>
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

// ---------- main footage (handheld micro-motion preserved; no punches) ----------
// Sequence runs to the end card so the fade-to-black plays OVER video; past the
// source's last frame the picture freezes at the settle (0.6s hold, natural end).
const MAIN_DUR = (EDL.end_card.from as number) - MAIN_FROM;
const SRC_LAST = (EDL.main.dur as number) - 1;
const MainInner: React.FC = () => {
  const local = useCurrentFrame();
  const vid = (
    <OffthreadVideo src={VIDEO} startFrom={0} />
  );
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

// ---------- v53 plate captions with karaoke red active word ----------
const CaptionInner: React.FC<{ cue: any }> = ({ cue }) => {
  const f = useCurrentFrame(); // sequence-local 0..dur
  const comp = f + (cue.f_from as number); // absolute composition frame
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

// ---------- ONE emphasis moment (dim 40% + face-safe placement, 0.8s fades) ----------
const EmpInner: React.FC<{ s: any }> = ({ s }) => {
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
        <div style={{ marginTop: EDL.caption_band.top + 6, textAlign: "center", fontFamily: INTER, fontWeight: 900, fontSize: 50, lineHeight: "64px", color: "#FFFFFF", letterSpacing: 1.5, ...Shadow }}>
          {(s.lines as string[]).map((l: string, i: number) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Emp: React.FC<{ s: any }> = ({ s }) => (
  <Sequence from={s.f_from} durationInFrames={s.f_to - s.f_from}>
    <EmpInner s={s} />
  </Sequence>
);

// ---------- fade-to-black + one white line ----------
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
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 40, color: "#FFFFFF", letterSpacing: 0.5, maxWidth: 560, textAlign: "center", ...Shadow }}>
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

export const Sofa55: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <style>{FONT_FACES}</style>
      <ColdOpen />
      <Main />
      {(EDL.captions as any[]).map((c, i) => <Caption key={i} cue={c} />)}
      <Emp s={EDL.emphasis_moment} />
      <FadeOut />
      <EndCard />
    </AbsoluteFill>
  );
};
