// PHASE 43 EDIT#1 - Porsche 911 GT3 RESTRAINED DARK-NEON (v43)
// Cold-open wing detail -> beat cuts + speed ramps (0.5x/1.5x eased) + match-cuts + short whip.
// Restraint R1-R6: no aurora (cool lift layer alpha<=0.15 only), headlight bloom r<=8px i<=0.5,
// blacks 8-12 IRE readable, wheel-ring 2-3px alpha<=0.6, whip<=6f, ramps 0.5x/1.5x eased,
// grain<=0.06 vignette<=0.3, ONE accent = car red. histmap alpha_composite-style soft glows,
// smootherstep camera, spring_pop, auto-fit, sparse foley, keyframe QA.
import React from "react";
import {
  AbsoluteFill, Audio, Composition, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import {
  W, H, FPS, CAR_RED, NIGHT, ARCHIVO, MONO, MONTSERRAT, FONT_FACES,
  popScale, popOpacity, smootherstep, clamp, softShadow,
} from "./theme43";

const VIDEO = staticFile("media/car.mp4");
const MASTER_FRAMES = 434; // 14.467s @30fps
const F = (sec: number) => Math.round(sec * FPS);

/* ---- source shot grid (proven v41 native cuts) + PHASE 43 ramp rates ---- */
// seg: [srcStartFrame, srcEndFrame, rate] -> screen length = (end-start)/rate
const SEGS: Array<{ from: number; dur: number; src: number; rate: number }> = [];
{
  const table: Array<[number, number, number]> = [
    [114, 148, 0.5],   // C0 wing detail cold-open 0.5x
    [0, 50, 1.5],      // W1 wide sunset 1.5x (horizon match)
    [50, 82, 1.0],     // W2 front moving
    [82, 98, 1.5],     // W3a front 3/4 attack
    [98, 114, 0.5],    // W3b front 3/4 settle (eased ramp)
    [148, 180, 1.5],   // W4 wide rear
    [180, 214, 0.5],   // W5 wheel close slow-mo
    [214, 246, 1.5],   // W6 profile pull
    [246, 278, 1.0],   // W7 dash
    [278, 312, 1.5],   // W8 sill
    [312, 336, 0.5],   // W9 seats slow-mo breather
    [344, 388, 1.0],   // W10 tail outro
  ];
  let acc = 0;
  for (const [s, e, r] of table) {
    const dur = Math.round((e - s) / r);
    SEGS.push({ from: acc, dur, src: s, rate: r });
    acc += dur;
  }
}
const CUTS = SEGS.slice(1).map((s) => s.from); // master-frame cut points
const segAt = (f: number) => {
  for (let i = SEGS.length - 1; i >= 0; i--) if (f >= SEGS[i].from) return i;
  return 0;
};

/* ---- restrained dark-neon grade stack ---- */
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const jx = Math.floor((f * 61) % 240) - 120;
  const jy = Math.floor((f * 97) % 240) - 120;
  return (
    <AbsoluteFill style={{
      backgroundImage: `url(${staticFile("noise.png")})`,
      backgroundRepeat: "repeat", opacity: 0.05, mixBlendMode: "overlay", // R6: <=0.06
      transform: `translate(${jx}px, ${jy}px)`,
    }} />
  );
};
const Vignette: React.FC = () => (
  <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0) 55%, rgba(4,6,12,0.28) 100%)", // R6: <=0.3
  }} />
);
// R1: NO aurora. cool lift layer only (alpha 0.11 <= 0.15) - keeps blacks readable (R3)
const NightLift: React.FC = () => (
  <AbsoluteFill style={{
    background: "linear-gradient(180deg, rgba(10,16,30,0.11) 0%, rgba(6,10,20,0.11) 100%)",
    mixBlendMode: "lighten",
  }} />
);

/* ---- neon accents: soft layered radial glows (alpha_composite-style, NO blobs) ---- */
// R2: headlight bloom core r<=8px, intensity<=0.5, long soft falloff
const HeadlightBloom: React.FC<{ f0: number; f1: number; x: number; y: number }> =
({ f0, f1, x, y }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const o = 0.5 * Math.min(1, (f - f0) / 6) * Math.min(1, (f1 - f) / 6);
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: 0, height: 0, pointerEvents: "none",
    }}>
      <div style={{
        position: "absolute", left: -8, top: -8, width: 16, height: 16, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,236,220,0.5) 0%, rgba(255,180,140,0.22) 42%, rgba(255,120,90,0) 72%)",
        opacity: o,
      }} />
      <div style={{
        position: "absolute", left: -64, top: -64, width: 128, height: 128, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,150,110,0.13) 0%, rgba(255,110,80,0.05) 45%, rgba(0,0,0,0) 70%)",
        opacity: o,
      }} />
    </div>
  );
};
// taillight restrained bloom (tail outro shot)
const TailGlow: React.FC<{ f0: number; x: number; y: number }> = ({ f0, x, y }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const o = 0.42 * Math.min(1, (f - f0) / 8);
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: 0, height: 0, pointerEvents: "none", opacity: o,
    }}>
      <div style={{
        position: "absolute", left: -7, top: -7, width: 14, height: 14, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,70,50,0.5) 0%, rgba(224,32,32,0.2) 45%, rgba(0,0,0,0) 72%)",
      }} />
    </div>
  );
};

/* ---- spec chip with leader line (VERIFIED specs only) ---- */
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
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: (1 - outT) * o }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <line x1={x} y1={y} x2={x + dx * lineP} y2={y + dy * lineP}
          stroke={CAR_RED} strokeWidth={3} opacity={0.85 * o} strokeDasharray="8 5" />
        <circle cx={x + dx * lineP} cy={y + dy * lineP} r={8 * lineP} fill={CAR_RED} opacity={o} />
      </svg>
      <div style={{
        position: "absolute", left: x, top: y - 56,
        transform: `translateX(${ax > x ? 8 : -8}px) scale(${s})`,
        transformOrigin: ax > x ? "left center" : "right center",
        background: "rgba(10,11,16,0.82)", border: `2.5px solid ${CAR_RED}`, borderRadius: 11,
        padding: big ? "11px 20px" : "9px 16px", boxShadow: softShadow(26, 10, 0.5),
      }}>
        <span style={{
          fontFamily: MONTSERRAT, fontWeight: 800, fontSize: big ? 30 : 24, color: "#FFFFFF",
          letterSpacing: 1.5, whiteSpace: "nowrap",
        }}>{label}</span>
      </div>
    </div>
  );
};

/* ---- rpm counter-ring (dash shot; circle match-cut from the wheel ring) ---- */
const RpmRing: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const roll = f1 - f0 - 10;
  const p = smootherstep((f - f0) / roll);
  const v = Math.round(6500 + 2500 * p);
  const settled = p >= 1;
  const outT = smootherstep((f - (f1 - 5)) / 5);
  const R = 74, CIRC = 2 * Math.PI * R;
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center",
      opacity: popOpacity(f, f0, 6) * (1 - outT), transform: `scale(${popScale(f, f0, 12)})`,
    }}>
      <div style={{
        width: 196, height: 196, borderRadius: "50%", background: "rgba(9,10,15,0.82)",
        display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
        boxShadow: softShadow(40, 14, 0.55),
      }}>
        <svg width={196} height={196} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
          <circle cx={98} cy={98} r={R} stroke="rgba(255,255,255,0.16)" strokeWidth={10} fill="none" />
          <circle cx={98} cy={98} r={R} stroke={CAR_RED} strokeWidth={10} fill="none"
            strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - p)} strokeLinecap="round"
            style={{ filter: settled ? "drop-shadow(0 0 8px rgba(224,32,32,0.5))" : undefined }} />
        </svg>
        <div style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: MONO, fontWeight: 700, fontSize: 44, color: settled ? CAR_RED : "#FFFFFF",
            fontVariantNumeric: "tabular-nums", letterSpacing: 1,
          }}>{v.toLocaleString("en-US")}</div>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 700, fontSize: 14, color: "rgba(255,255,255,0.75)", letterSpacing: 4, marginTop: 2 }}>RPM</div>
        </div>
        {settled && (
          <div style={{
            position: "absolute", bottom: -46, left: 0, right: 0, display: "flex", justifyContent: "center",
          }}>
            <span style={{
              background: CAR_RED, color: "#fff", fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 15,
              letterSpacing: 3, padding: "5px 16px", borderRadius: 999,
              transform: `scale(${popScale(f, f1 - 10, 10)})`, boxShadow: softShadow(20, 8, 0.45),
            }}>REDLINE · 9,000</span>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---- name lower-third (proven card, red border-left) ---- */
const NameTag: React.FC<{ f0: number; f1: number }> = ({ f0, f1 }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const inn = popScale(f, f0, 14);
  const outT = smootherstep((f - (f1 - 8)) / 8);
  return (
    <div style={{
      position: "absolute", left: 44, bottom: 262, opacity: (1 - outT) * popOpacity(f, f0, 6),
      transform: `translateX(${(1 - inn) * -44}px) scale(${inn})`, transformOrigin: "left bottom",
    }}>
      <div style={{
        background: "rgba(9,10,15,0.82)", borderLeft: `6px solid ${CAR_RED}`, borderRadius: 10,
        padding: "13px 24px 11px 18px", boxShadow: softShadow(34, 12, 0.5),
      }}>
        <div style={{ fontFamily: MONO, fontSize: 15, color: CAR_RED, letterSpacing: 5, marginBottom: 4 }}>PORSCHE</div>
        <div style={{ fontFamily: ARCHIVO, fontSize: 40, color: "#FFFFFF", letterSpacing: 0.5 }}>911 GT3</div>
      </div>
    </div>
  );
};

/* ---- cold-open lockup: UPPER THIRD (restrained; no full-frame wash, red bar only) ---- */
const ColdOpenLockup: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 62) return null;
  const inn = popScale(f, 5, 14);
  const o = popOpacity(f, 5, 6);
  const outT = smootherstep((f - 55) / 7);
  const sweep = smootherstep((f - 16) / 16);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: 96, textAlign: "center",
      opacity: o * (1 - outT), transform: `scale(${inn})`, transformOrigin: "center top",
    }}>
      <div style={{
        fontFamily: MONO, fontSize: 21, color: "#FFFFFF", letterSpacing: 10,
        textShadow: "0 4px 18px rgba(0,0,0,0.8)", marginBottom: 6,
      }}>PORSCHE 911</div>
      <div style={{
        fontFamily: ARCHIVO, fontSize: 112, color: "#FFFFFF", lineHeight: 1, letterSpacing: -1,
        textShadow: "0 8px 36px rgba(0,0,0,0.72), 0 2px 8px rgba(0,0,0,0.75)",
      }}>GT3</div>
      <div style={{
        height: 7, width: `${sweep * 46}%`, background: CAR_RED, margin: "12px auto 0",
        borderRadius: 3.5, boxShadow: "0 0 14px rgba(224,32,32,0.45)",
      }} />
    </div>
  );
};

/* ---- outro wordmark + seamless loop-hold (frozen cold-open frame counteracts source fade) ---- */
const Outro43: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 396) return null;
  const hold = smootherstep((f - 412) / 7);
  const sweep = smootherstep((f - 400) / 10);
  return (
    <AbsoluteFill>
      {f >= 412 && (
        <AbsoluteFill style={{ opacity: hold * 0.95 }}>
          <Img src={staticFile("media/car_f0.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </AbsoluteFill>
      )}
      <div style={{
        position: "absolute", left: 0, right: 0, top: 452, textAlign: "center",
        opacity: popOpacity(f, 396, 6), transform: `scale(${popScale(f, 396, 14)})`,
      }}>
        <div style={{
          fontFamily: MONO, fontSize: 20, color: "#FFFFFF", letterSpacing: 12, marginBottom: 8,
          textShadow: "0 4px 18px rgba(0,0,0,0.85)",
        }}>PORSCHE</div>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 108, color: "#FFFFFF", letterSpacing: -1,
          textShadow: "0 8px 36px rgba(0,0,0,0.75), 0 2px 8px rgba(0,0,0,0.78)",
        }}>911 GT3</div>
        <div style={{
          height: 7, width: `${sweep * 60}%`, background: CAR_RED, margin: "14px auto 0",
          borderRadius: 3.5, boxShadow: "0 0 14px rgba(224,32,32,0.45)",
        }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---- per-segment 2.5D camera (smootherstep ease-out; restrained moves) ---- */
const CAM: Array<{ s0: number; s1: number; x0: number; x1: number; y0: number; y1: number }> = [
  { s0: 1.10, s1: 1.17, x0: 4, x1: -6, y0: 0, y1: -6 },    // C0 wing push
  { s0: 1.03, s1: 1.09, x0: -6, x1: 8, y0: 0, y1: -4 },    // W1 wide (horizon)
  { s0: 1.06, s1: 1.12, x0: -6, x1: 6, y0: 0, y1: 0 },     // W2 front
  { s0: 1.08, s1: 1.11, x0: 10, x1: 14, y0: 0, y1: 0 },    // W3a attack
  { s0: 1.11, s1: 1.18, x0: 14, x1: -6, y0: 0, y1: -5 },   // W3b settle push
  { s0: 1.05, s1: 1.10, x0: -6, x1: 7, y0: 2, y1: -4 },    // W4 wide rear
  { s0: 1.10, s1: 1.16, x0: -5, x1: 5, y0: 0, y1: 0 },     // W5 wheel slow
  { s0: 1.12, s1: 1.04, x0: 10, x1: -10, y0: 0, y1: 2 },   // W6 profile PULL-BACK
  { s0: 1.08, s1: 1.14, x0: -4, x1: 6, y0: 0, y1: -3 },    // W7 dash
  { s0: 1.10, s1: 1.16, x0: 6, x1: -6, y0: 0, y1: 0 },     // W8 sill
  { s0: 1.10, s1: 1.15, x0: -5, x1: 4, y0: 0, y1: -4 },    // W9 seats slow
  { s0: 1.08, s1: 1.11, x0: 0, x1: 0, y0: 0, y1: -4 },     // W10 tail
];

/* ---- wheel-ring accent (R4: 2.5px stroke, alpha<=0.6) windowed to wheel shot ---- */
const WheelRing: React.FC<{ f0: number; f1: number; cx: number; cy: number; r: number }> =
({ f0, f1, cx, cy, r }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const p = smootherstep((f - f0) / 12);
  const outT = smootherstep((f - (f1 - 6)) / 6);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.6 * (1 - outT) }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={CAR_RED} strokeWidth={3}
        strokeDasharray={`${CIRC(r) * p} ${CIRC(r)}`} strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`} />
    </svg>
  );
};
const CIRC = (r: number) => 2 * Math.PI * r;

/* ---- per-segment camera + video (Sequence-local time so startFrom maps 1:1) ---- */
const SegVideo: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame(); // local within the segment Sequence
  const seg = SEGS[i];
  const c = CAM[i];
  const t = clamp(f / Math.max(seg.dur, 1), 0, 1);
  const e = 1 - Math.pow(1 - t, 3); // ease-out attack
  const scale = c.s0 + (c.s1 - c.s0) * e;
  const x = c.x0 + (c.x1 - c.x0) * e;
  const y = c.y0 + (c.y1 - c.y0) * e;
  // whip-in on every cut: 5-frame directional blur (R5: <=6f)
  const whip = f < 5 ? 1 - f / 5 : 0;
  const blur = whip * 10;
  const kick = 1 + whip * 0.03;
  return (
    <AbsoluteFill style={{ background: NIGHT, justifyContent: "center", alignItems: "center" }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden",
        transform: `scale(${scale * kick}) translate(${x}px, ${y}px)`,
        filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined,
      }}>
        <OffthreadVideo src={VIDEO} muted startFrom={seg.src} playbackRate={seg.rate}
          style={{ filter: `saturate(1.02) contrast(1.08) brightness(${i === 8 ? 1.40 : i === 9 ? 1.30 : 1.01})` }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---- scene: per-seg video Sequences + master-frame graphics layer ---- */
const Scene43: React.FC = () => {
  const f = useCurrentFrame();
  const i = segAt(f);
  const seg = SEGS[i];
  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      {SEGS.map((s, k) => (
        <Sequence key={`v${k}`} from={s.from} durationInFrames={s.dur}>
          <SegVideo i={k} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* neon accents windowed to shots (coordinates QA-verified) */}
        {i === 2 && <HeadlightBloom f0={seg.from + 3} f1={seg.from + seg.dur - 2} x={505} y={615} />}
        {i === 6 && <WheelRing f0={seg.from + 6} f1={seg.from + seg.dur - 2} cx={360} cy={855} r={138} />}
        {i === 11 && <TailGlow f0={seg.from + 4} x={388} y={640} />}
        <NightLift />
        <Vignette />
        <Grain />
        {/* ---- graphics (VERIFIED specs only; single red accent) ---- */}
        <ColdOpenLockup />
        <NameTag f0={106} f1={130} />
        <SpecChip f0={150} f1={174} x={168} y={486} ax={380} ay={665} label="0–100 · 3.4S" />
        <SpecChip f0={180} f1={196} x={100} y={476} ax={470} ay={600} label="4.0L FLAT-6" />
        <SpecChip f0={208} f1={262} x={92} y={452} ax={380} ay={610} label="20″/21″ FORGED" />
        <Tape43 f0={270} f1={286} y={348}>NATURALLY ASPIRATED</Tape43>
        <SpecChip f0={274} f1={286} x={96} y={486} ax={396} ay={640} label="318 KM/H" big />
        <RpmRing f0={292} f1={318} />
        <Outro43 />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---- tape (restrained: smaller type, windowed) ---- */
const Tape43: React.FC<{ f0: number; f1: number; children: React.ReactNode; y: number }> =
({ f0, f1, children, y }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const w = smootherstep((f - f0) / 9);
  const outT = smootherstep((f - (f1 - 5)) / 5);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: y, textAlign: "center",
      opacity: popOpacity(f, f0, 5) * (1 - outT),
    }}>
      <span style={{ position: "relative", display: "inline-block", transform: "rotate(-1.6deg)" }}>
        <span style={{
          position: "absolute", left: -12, right: -12 + (1 - w) * 110, top: "8%", height: "84%",
          background: CAR_RED, opacity: 0.85, borderRadius: 4,
        }} />
        <span style={{
          position: "relative", fontFamily: ARCHIVO, fontSize: 34, color: "#FFFFFF", letterSpacing: 1,
          textShadow: "0 2px 8px rgba(0,0,0,0.4)",
        }}>{children}</span>
      </span>
    </div>
  );
};

/* ---- sparse one-shot foley under engine bed (0.13-0.32; cut-timed -0.17s proven shift) ---- */
const CUES: Array<[string, number, number]> = [
  ["impact", 0.03, 0.32],
  ["whoosh", 2.097, 0.22], ["whoosh", 3.197, 0.22], ["whoosh", 4.263, 0.22],
  ["whoosh", 4.63, 0.2],   // W3a->W3b ramp
  ["riser", 6.2, 0.2],     // into wheel slow-mo
  ["whoosh", 6.43, 0.22], ["whoosh", 8.697, 0.22], ["whoosh", 9.43, 0.2],
  ["tick", 9.7, 0.13], ["tick", 9.9, 0.13], ["tick", 10.1, 0.13], ["tick", 10.3, 0.13],
  ["impact", 10.47, 0.28], // odometer settles 9,000
  ["whoosh", 10.497, 0.2], ["whoosh", 11.23, 0.2],
  ["whoosh", 12.83, 0.2],
  ["impact", 13.4, 0.26],  // outro wordmark
];

const Sound43: React.FC = () => (
  <>
    {SEGS.map((s, i) => (
      <Sequence key={`eng${i}`} from={s.from} durationInFrames={s.dur}>
        <Audio src={VIDEO} startFrom={s.src} playbackRate={s.rate} volume={0.9} />
      </Sequence>
    ))}
    {CUES.map(([name, sec, gain], i) => (
      <Sequence key={`sfx${i}`} from={F(sec)} durationInFrames={240}>
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={gain} />
      </Sequence>
    ))}
  </>
);

export const CarReel43: React.FC = () => (
  <AbsoluteFill style={{ background: NIGHT }}>
    <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
    <Sequence from={0} durationInFrames={MASTER_FRAMES}>
      <Scene43 />
    </Sequence>
    <Sound43 />
  </AbsoluteFill>
);

export const RemotionRoot43: React.FC = () => (
  <Composition
    id="CarReel43"
    component={CarReel43}
    durationInFrames={MASTER_FRAMES}
    fps={FPS}
    width={W}
    height={H}
  />
);
