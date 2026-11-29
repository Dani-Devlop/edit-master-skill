// PHASE 37 - EKKO CAST - Root composition (Remotion render pipeline, MCP-first)
import React from "react";
import {
  AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, SmoothYTransition, staticFile,
  interpolate, useCurrentFrame,
} from "remotion";
import {
  W, H, FPS, ACCENT, FONT_FACES, smootherstep, clamp, popScale, popOpacity, softShadow,
} from "./theme";
import {
  Grade, HookLockup, KaraokeCaptions, LowerThird, TripleStack, NothingChanges,
  BubblePops1, BubblePops2, BeforeAfter, CounterRing, QuoteFullscreen, BarsGraph,
} from "./overlays";

const F = (sec: number) => Math.round(sec * 30);
const VIDEO = staticFile("media/edit_base.mp4");
const MASTER_FRAMES = 2454;      // 81.788s @30fps
const OUTRO_F = 2322;            // 77.4s - outro starts (red EKKO logo)

// T4 camera: punch-in on cuts (src cuts 6.47/8.07/16.5/17.73/54.87/55.97 -> master frames)
const PUNCHES: Array<{ f: number; to: number }> = [
  { f: 239, to: 1.045 }, { f: 287, to: 1.09 }, { f: 540, to: 1.13 },
  { f: 577, to: 1.09 }, { f: 1691, to: 1.13 }, { f: 1724, to: 1.09 },
];
const zoomAt = (f: number): number => {
  let level = 1.0;
  for (const p of PUNCHES) {
    if (f >= p.f) {
      const t = (f - p.f) / 16;
      level = level + (p.to - level) * smootherstep(t);
    }
  }
  return level;
};

// T7 pattern interrupt window (garbled/overlap speech 64.3-67.3s): desat + push, snap back
const INT_A = 1929, INT_B = 2019;
const interruptAt = (f: number) => {
  const t = smootherstep((f - INT_A) / 50) - smootherstep((f - INT_B) / 16);
  return clamp(t, 0, 1);
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const intr = interruptAt(f);
  // end zoom-through SHRINK-to-card (76.0-77.4s): clearly visible card shrink
  const shrink = smootherstep((f - 2272) / 50);
  const zoom = zoomAt(f) * (1 + intr * 0.06) * (1 - shrink * 0.22);
  const dutch =
    f < 55 ? -2.5 * (1 - smootherstep((f - 40) / 15))
    : f >= INT_B && f < 1572 ? 2.0 * (1 - smootherstep((f - INT_B) / 14))
    : 0;
  return (
    <AbsoluteFill style={{ background: "#050505" }}>
      <div style={{
        position: "absolute", inset: 0,
        transform: `scale(${zoom}) rotate(${dutch}deg)`,
        borderRadius: shrink > 0.02 ? 34 : 0,
        overflow: "hidden",
        boxShadow: shrink > 0.02 ? softShadow(80, 24, 0.7) : undefined,
      }}>
        <div style={{
          position: "absolute", inset: 0,
          filter: intr > 0.01 ? `grayscale(${intr * 0.8}) brightness(${1 - intr * 0.22})` : undefined,
        }}>
          <OffthreadVideo src={VIDEO} muted />
        </div>
        <HookLockup />
        <KaraokeCaptions />
        <LowerThird name="NUNO" tag="EKKO ATHLETE — VOICE" f0={288} f1={363} />
        <LowerThird name="JACOB" tag="EKKO ATHLETE" f0={846} f1={921} />
        <TripleStack />
        <NothingChanges />
        <BubblePops1 />
        <BeforeAfter />
        <CounterRing />
        <BubblePops2 />
        <QuoteFullscreen />
        <BarsGraph />
      </div>
      {/* snap-back flash */}
      {f >= INT_B && f < INT_B + 3 && (
        <AbsoluteFill style={{ background: "#FFFFFF", opacity: 0.22 }} />
      )}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame(); // local frame from 2322
  const s = 2.3 * (1 + (1 - popScale(f, 0, 22)) * 0.9); // zoom-through entry -> 2.3x brand zoom
  return (
    <AbsoluteFill style={{ background: "#050505" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${s})` }}>
        <OffthreadVideo src={VIDEO} muted startFrom={OUTRO_F} />
      </div>
    </AbsoluteFill>
  );
};

// T9 sound cue-sheet: clicks=text, highlighter=tick, whoosh=transition, impact=slam, riser=build
const CUES: Array<[string, number, number]> = [
  ["impact", 0.05, 0.55], ["impact", 0.80, 0.50], ["whoosh", 1.45, 0.35],
  ["whoosh", 9.55, 0.40], ["pop", 10.0, 0.30], ["pop", 11.0, 0.30], ["pop", 12.0, 0.30],
  ["whoosh", 24.15, 0.35], ["pop", 24.3, 0.30], ["pop", 24.9, 0.30], ["pop", 25.4, 0.30],
  ["whoosh", 26.55, 0.35], ["tick", 26.7, 0.24], ["impact", 27.3, 0.50], ["pop", 28.2, 0.30],
  ["whoosh", 42.05, 0.35], ["pop", 42.2, 0.30],
  ["riser", 48.5, 0.30], ["pop", 49.0, 0.30], ["pop", 51.45, 0.30],
  ["pop", 52.2, 0.30], ["pop", 54.0, 0.30], ["pop", 55.8, 0.30],
  ["riser", 58.0, 0.30], ["impact", 58.4, 0.45], ["impact", 60.0, 0.40], ["impact", 61.6, 0.40],
  ["whoosh", 64.75, 0.42], ["whoosh", 67.35, 0.42],
  ["riser", 68.6, 0.32], ["impact", 69.8, 0.50], ["whoosh", 76.4, 0.35],
];

const SoundTrack: React.FC = () => {
  const f = useCurrentFrame();
  // speech dip during pattern interrupt (reverb-ish duck), clean snap-back restore
  const intr = interruptAt(f);
  const speechVol = 1 - intr * 0.62;
  return (
    <>
      <Audio src={staticFile("media/base_audio.m4a")} volume={speechVol} />
      <Audio src={staticFile("media/bed.wav")} volume={1.0} />
      {CUES.map(([name, sec, gain], i) => (
        <Sequence key={i} from={F(sec)} durationInFrames={240}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={gain} />
        </Sequence>
      ))}
    </>
  );
};

export const EkkoCast37: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#050505" }}>
      <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
      <Sequence from={0} durationInFrames={OUTRO_F}>
        <Scene />
      </Sequence>
      <Sequence from={OUTRO_F} durationInFrames={MASTER_FRAMES - OUTRO_F}>
        <Outro />
      </Sequence>
      <SoundTrack />
      <Grade />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="EkkoCast37"
      component={EkkoCast37}
      durationInFrames={MASTER_FRAMES}
      fps={FPS}
      width={W}
      height={H}
    />
  </>
);
