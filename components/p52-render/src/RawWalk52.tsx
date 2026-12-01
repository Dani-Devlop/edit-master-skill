// PHASE 52 - v52: F19 RAW-WALK on the outdoor walking footage (variant A only).
// Style-fit gate verdict: volt canvas MISMATCH (G2 fit 4.0) -> footage-first genre.
//   W1 >=90% live footage (96.3%), NO canvas scenes/face-cards/confetti.
//   W2 captions: single line <=7 words, lower-third y66-74% (face keep-out wins:
//      text top 845 below chin box 833), plain white + soft shadow, NO plate,
//      highlight <=1 word/line soft volt, serif-italic rare (1 use).
//   W3 max 2 emotional slams over footage dimmed 40%, centered-white-bold placed
//      BELOW the measured face (V5-TAPE rule wins over full centering), 0.8s fades.
//   W4 cold-open strongest line 9.30-11.30s as ONE simple top title, <=2s, no plate.
//   W5 handheld feel kept (prepped = light vidstab, walk bob 1.64Hz kept);
//      2 slow punch-ins 1.0->1.12 smootherstep on key lines (chin-anchored origin);
//      no whips; no cuts except the cold-open entry + fade-out (at speech pauses).
//   W6 sound: ambient gated to -23.3dB under voice in gaps; 'Dreams Become Real'
//      (Kevin MacLeod, CC-BY) very-subtle bed ducked -18dB (audio muxed post-render).
//   W7 grade = p50 prepped chain only (natural autumn, sky roll-off).
//   W8 last line lands on footage -> fade to black 0.6s -> ONE white line.
// FRAME-CONTEXT RULE (learned this phase): useCurrentFrame() MUST be called INSIDE
// the Sequence's child component — calling it in the parent reads the ROOT frame
// and silences every fade (v52 first render shipped invisible captions).
// ENGINE LOCK: Remotion 4.0.547 local ONLY; ffmpeg = mux/measure only.
import React from "react";
import {
  AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
  interpolate,
} from "remotion";
import edlData from "./walk52_edl.json";
import { FPS, smootherstep, INTER, PLAYFAIR, FONT_FACES, VOLT } from "./theme45";

const VIDEO = staticFile("media/source_prepped.mp4");
const EDL = edlData as any;
const MAIN_FROM = EDL.main.from as number; // 60

const Shadow = { textShadow: "0 2px 14px rgba(0,0,0,0.60), 0 0 6px rgba(0,0,0,0.35)" } as const;

// caption auto-fit 46->28 targeting the v45 safe column (512px)
const fitFont = (text: string, base = 46) => {
  const w = (fs: number) => text.length * 0.52 * fs;
  for (const fs of [base, 42, 38, 34, 30, 28]) {
    if (w(fs) <= 512) return fs;
  }
  return 28;
};

// ---------- W4 cold open ----------
const ColdOpenInner: React.FC = () => {
  const f = useCurrentFrame(); // sequence-local: 0..59
  const dur = EDL.cold_open.dur as number;
  const op = interpolate(f, [0, 4, dur - 8, dur - 1], [0, 1, 1, 0.85], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <OffthreadVideo src={VIDEO} startFrom={EDL.cold_open.src_frame} />
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", opacity: op }}>
        <div style={{ marginTop: 96, textAlign: "center", fontFamily: INTER, fontWeight: 900, fontSize: 44, lineHeight: "54px", color: "#FFFFFF", letterSpacing: 1, ...Shadow }}>
          {(EDL.cold_open.title_lines as string[]).map((l, i) => (
            <div key={i}>{l}</div>
          ))}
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

// ---------- main footage with W5 punch-ins ----------
const MainInner: React.FC = () => {
  const local = useCurrentFrame(); // sequence-local 0..1150
  const comp = local + MAIN_FROM;
  let scale = 1;
  for (const p of EDL.punches as any[]) {
    const { f_from, f_up, f_back, mag } = p;
    if (comp >= f_from && comp <= f_back) {
      if (comp <= f_up) scale = Math.max(scale, 1 + mag * smootherstep((comp - f_from) / (f_up - f_from)));
      else scale = Math.max(scale, 1 + mag * (1 - smootherstep((comp - f_up) / (f_back - f_up))));
    }
  }
  // face-bottom-anchored punch: chin (Haar box max 833) stays pinned so the
  // caption band top (845) keeps its margin at full zoom (V5-TAPE safe)
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "360px 833px" }}>
      <OffthreadVideo src={VIDEO} startFrom={0} />
    </AbsoluteFill>
  );
};
const Main: React.FC = () => (
  <Sequence from={MAIN_FROM} durationInFrames={EDL.main.dur}>
    <MainInner />
  </Sequence>
);

// ---------- W2 captions ----------
const CaptionInner: React.FC<{ cue: any }> = ({ cue }) => {
  const f = useCurrentFrame(); // 0..dur inside the cue window
  const dur = cue.f_to - cue.f_from;
  const op = interpolate(f, [0, 5, dur - 5, dur], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const words = String(cue.text).split(" ");
  const fs = fitFont(String(cue.text));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", opacity: op }}>
      <div style={{ marginTop: EDL.caption_band.top, maxWidth: 640, textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: fs, lineHeight: 1.18, color: "#FFFFFF", ...Shadow }}>
        {words.map((w: string, i: number) => {
          const base = w.toLowerCase().replace(/[.,!?]/g, "");
          const isHl = cue.highlight && base === String(cue.highlight).toLowerCase();
          const style: React.CSSProperties = isHl
            ? { color: VOLT, opacity: 0.94, fontFamily: cue.serif ? PLAYFAIR : INTER, fontStyle: cue.serif ? "italic" : "normal", textShadow: "0 2px 18px rgba(0,0,0,0.75), 0 0 6px rgba(0,0,0,0.45)" }
            : {};
          return <span key={i} style={style}>{w}{i < words.length - 1 ? " " : ""}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};
const Caption: React.FC<{ cue: any }> = ({ cue }) => (
  <Sequence from={cue.f_from} durationInFrames={cue.f_to - cue.f_from}>
    <CaptionInner cue={cue} />
  </Sequence>
);

// ---------- W3 slams (dim 40% + face-safe placement, 0.8s fades) ----------
const SlamInner: React.FC<{ s: any }> = ({ s }) => {
  const f = useCurrentFrame();
  const dur = s.f_to - s.f_from;
  const fade = s.fade as number;
  const op = interpolate(f, [0, fade, dur - fade, dur], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.40)" }} />
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
        <div style={{ marginTop: EDL.slam_zone.top, textAlign: "center", fontFamily: INTER, fontWeight: 900, fontSize: EDL.slam_zone.font, lineHeight: "72px", color: "#FFFFFF", letterSpacing: 1.5, ...Shadow }}>
          {(s.lines as string[]).map((l, i) => (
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

// ---------- W8 fade-to-black + one white line ----------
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
  const f = useCurrentFrame(); // 0..47 inside the card
  const op = interpolate(f, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: op }}>
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 44, color: "#FFFFFF", letterSpacing: 0.5, ...Shadow }}>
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

export const RawWalk52: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <style>{FONT_FACES}</style>
      <ColdOpen />
      <Main />
      {(EDL.captions as any[]).map((c, i) => <Caption key={i} cue={c} />)}
      {(EDL.slams as any[]).map((s, i) => <Slam key={i} s={s} />)}
      <FadeOut />
      <EndCard />
    </AbsoluteFill>
  );
};
