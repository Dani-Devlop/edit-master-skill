// PHASE 39 - EKKO CAST v39 - proven v37 pipeline + F1-F4 ref vocabulary (additive)
// Base: Root.tsx (p37-render, committed sha 8e03c81) - camera/grade/captions unchanged.
import React from "react";
import {
  AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import {
  W, H, FPS, ACCENT, FONT_FACES, smootherstep, clamp, popScale, softShadow,
} from "./theme";
import {
  Grade, KaraokeCaptions, LowerThird, NothingChanges,
  BubblePops1, BubblePops2, BeforeAfter, CounterRing, QuoteFullscreen, BarsGraph,
} from "./overlays";
import {
  Hook39, TripleStack39, F2World, F1World, F4aWorld, F4bWorld, F3World, BreatherTail, EndCard39, REF_FONT_FACES,
} from "./refkit";

const F = (sec: number) => Math.round(sec * 30);
const VIDEO = staticFile("media/edit_base.mp4");
const MASTER_FRAMES = 2454;      // 81.788s @30fps (proven)
const OUTRO_F = 2322;            // 77.4s - outro starts (red EKKO logo)

// T4 camera: punch-in on cuts (proven values)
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

// T7 pattern interrupt window (proven)
const INT_A = 1929, INT_B = 2019;
const interruptAt = (f: number) => {
  const t = smootherstep((f - INT_A) / 50) - smootherstep((f - INT_B) / 16);
  return clamp(t, 0, 1);
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const intr = interruptAt(f);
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
        <Hook39 />
        {/* Mode A worlds: directly above footage, BELOW captions (speech karaoke always visible) */}
        <F2World f0={466} f1={720} />
        <F1World f0={924} f1={1064} />
        <BreatherTail f0={1074} f1={1132} />
        <F4aWorld f0={1134} f1={1258} />
        <F4bWorld f0={1356} f1={1466} />
        <F3World f0={2022} f1={2066} />
        <KaraokeCaptions />
        <LowerThird name="NUNO" tag="EKKO ATHLETE — VOICE" f0={288} f1={363} />
        <LowerThird name="JACOB" tag="EKKO ATHLETE" f0={846} f1={921} />
        <BubblePops1 />
        <TripleStack39 />
        <NothingChanges />
        <BeforeAfter />
        <CounterRing />
        <BubblePops2 />
        <QuoteFullscreen />
        <BarsGraph />
      </div>
      {f >= INT_B && f < INT_B + 3 && (
        <AbsoluteFill style={{ background: "#FFFFFF", opacity: 0.22 }} />
      )}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame(); // local frame from 2322
  // clean end-card takes over at f78 (master 2400) - the source wordmark glitch-decays from ~80.4s
  if (f >= 78) return <EndCard39 f0={78} />;
  // zoom-through entry settles at 1.45x so the EKKO CAST wordmark reads fully (critic r1 fix)
  const s = 1.45 * (1 + (1 - popScale(f, 0, 22)) * 0.55);
  return (
    <AbsoluteFill style={{ background: "#050505" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${s})` }}>
        <OffthreadVideo src={VIDEO} muted startFrom={OUTRO_F} />
      </div>
    </AbsoluteFill>
  );
};

// T9 cue-sheet: proven v37 cues + v39 world cues (dedup vs proven hits)
const CUES: Array<[string, number, number]> = [
  // ---- proven v37 cues ----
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
  // ---- v39 F2 world ----
  ["whoosh", 15.53, 0.42], ["pop", 16.43, 0.24], ["pop", 16.83, 0.24],
  ["tick", 19.2, 0.18], ["tick", 19.45, 0.18], ["tick", 19.7, 0.18],
  ["tick", 19.95, 0.18], ["tick", 20.2, 0.18], ["whoosh", 23.8, 0.40],
  // ---- v39 F1 world ----
  ["whoosh", 30.8, 0.42], ["tick", 31.0, 0.2], ["tick", 31.3, 0.2],
  ["tick", 31.93, 0.22], ["pop", 33.87, 0.28], ["whoosh", 35.43, 0.38],
  // ---- v39 F4a world ----
  ["whoosh", 37.8, 0.42], ["pop", 37.87, 0.26], ["tick", 38.33, 0.24],
  ["pop", 38.93, 0.22], ["pop", 39.27, 0.22], ["impact", 41.0, 0.45],
  // ---- v39 F4b world ----
  ["whoosh", 45.2, 0.42], ["pop", 45.27, 0.26], ["tick", 46.2, 0.22],
  ["impact", 47.3, 0.50], ["pop", 47.35, 0.30], ["whoosh", 48.8, 0.36],
  // ---- v39 F3 world ----
  ["whoosh", 67.42, 0.30], ["tick", 67.6, 0.2], ["tick", 67.9, 0.2], ["riser", 67.8, 0.26],
];

const SoundTrack: React.FC = () => {
  const f = useCurrentFrame();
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

export const EkkoCast39: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#050505" }}>
      <style dangerouslySetInnerHTML={{ __html: FONT_FACES + REF_FONT_FACES }} />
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

export const RemotionRoot39: React.FC = () => (
  <>
    <Composition
      id="EkkoCast39"
      component={EkkoCast39}
      durationInFrames={MASTER_FRAMES}
      fps={FPS}
      width={W}
      height={H}
    />
  </>
);
