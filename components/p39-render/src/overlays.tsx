// PHASE 37 - talking-head playbook overlays (T1-T10) - Remotion render project
// Layout safety: face occupies ~y 230-540 (zoom<=1.13), captions y ~814-980,
// safe zone (IG UI) below y 1070. No element crosses the face (V5).
import React from "react";
import {
  AbsoluteFill, staticFile, useCurrentFrame,
} from "remotion";
import {
  W, H, ACCENT, INK, DIM, CARD, INTER, PLAYFAIR, ARCHIVO, MONTSERRAT,
  popScale, popOpacity, parabolicHop, smootherstep, clamp, softShadow,
} from "./theme";
import { segAt, wordsOf, isKeyword } from "./captions";

const F = (sec: number) => Math.round(sec * 30);

/* ---------------- T10 grade: grain + halation + vignette (natural skin kept) ---------------- */
export const Grade: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse 140% 120% at 50% 40%, rgba(255,140,110,0.045) 0%, rgba(0,0,0,0) 48%)",
        mixBlendMode: "screen",
      }} />
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse 145% 125% at 50% 45%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.22) 100%)",
      }} />
      <div style={{ position: "absolute", inset: -256, opacity: 0.05,
        backgroundImage: `url(${staticFile("noise.png")})`, backgroundRepeat: "repeat",
        transform: `translate(${(f * 7) % 512}px, ${(f * 13) % 512}px)` }} />
    </AbsoluteFill>
  );
};

/* ---------------- T1 hook kinetic lockup (0-1.5s): NO ACTION. / NO EXECUTION. ---------------- */
export const HookLockup: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 48) return null;
  const s1 = popScale(f, 3, 12);
  const s2 = popScale(f, 24, 12);
  const o1 = popOpacity(f, 3, 6);
  const o2 = popOpacity(f, 24, 6);
  const out = smootherstep((f - 40) / 6);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `rotate(-2.5deg)`, textAlign: "center" }}>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 78, color: INK, letterSpacing: -1,
          transform: `scale(${s1})`, opacity: o1 * (1 - out),
          textShadow: softShadow(30, 10, 0.6), lineHeight: 1.05,
        }}>NO <span style={{ color: ACCENT }}>ACTION.</span></div>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 64, color: INK, marginTop: 14, letterSpacing: -1,
          transform: `scale(${s2})`, opacity: o2 * (1 - out),
          textShadow: softShadow(30, 10, 0.6), lineHeight: 1.05,
        }}>NO <span style={{ color: ACCENT }}>EXECUTION.</span></div>
      </div>
      {f < 5 && <AbsoluteFill style={{ background: ACCENT, opacity: f < 2 ? 0.5 : 0 }} />}
      {f >= 24 && f < 27 && <AbsoluteFill style={{ background: ACCENT, opacity: f < 26 ? 0.45 : 0 }} />}
    </AbsoluteFill>
  );
};

/* ---------------- T2 karaoke captions: two-font, highlighter, auto-fit, pop blur-in ---------------- */
export const KaraokeCaptions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (t < 1.55 || t > 76.6) return null;
  const seg = segAt(t);
  if (!seg) return null;
  const words = wordsOf(seg);
  if (words.length === 0) return null;
  const fs = seg.text.length > 40 ? 34 : seg.text.length > 26 ? 38 : 42; // auto-fit (V4)
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", paddingBottom: 300 }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 460,
        background: "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 100%)", pointerEvents: "none" }} />
      <div style={{
        display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 8px",
        maxWidth: 600, margin: "0 auto", padding: "16px 24px",
        background: "rgba(8,8,8,0.55)", borderRadius: 18, backdropFilter: "blur(6px)",
        boxShadow: softShadow(40, 12, 0.5),
      }}>
        {words.map((w, i) => {
          const active = t >= w.start && t <= w.end + 0.1;
          const upcoming = t < w.start;
          const kw = isKeyword(w.word);
          const born = popScale(f, F(w.start), 9);
          return (
            <span key={i} style={{
              fontFamily: kw ? PLAYFAIR : INTER,
              fontStyle: kw ? "italic" : "normal",
              fontWeight: 800,
              fontSize: kw ? fs + 8 : fs,
              color: INK,
              opacity: upcoming ? 0.5 : 1,
              background: active ? ACCENT : "transparent",
              borderRadius: 8, padding: "0 8px",
              transform: `scale(${active ? 1.1 : born})`,
              lineHeight: 1.28,
              textShadow: "0 2px 10px rgba(0,0,0,0.55)",
            }}>{w.word}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- T3 lower-thirds: voice attribution (NUNO off-screen / JACOB on-mic) ---------------- */
export const LowerThird: React.FC<{ name: string; tag: string; f0: number; f1: number }> =
({ name, tag, f0, f1 }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const inS = popScale(f, f0, 14);
  const outT = smootherstep((f - (f1 - 8)) / 8);
  return (
    <div style={{
      position: "absolute", left: 40, bottom: 235, opacity: 1 - outT,
      transform: `translateX(${(1 - inS) * -40}px) scale(${inS})`,
    }}>
      <div style={{
        background: CARD, borderLeft: `6px solid ${ACCENT}`, borderRadius: 10,
        padding: "14px 26px 12px 20px", boxShadow: softShadow(34, 12, 0.5),
      }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: INK, letterSpacing: 1 }}>{name}</div>
        <div style={{ fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 14, color: DIM, letterSpacing: 3, marginTop: 2 }}>{tag}</div>
      </div>
    </div>
  );
};

/* ---------------- T6 listicle: rhombus numbers + bars (spoken 24.3-25.8s) ---------------- */
export const TripleStack: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 724 || f > 798) return null;
  const rows = [
    { n: "1", label: "YOU WANT TO DO THIS.", f0: 729 },
    { n: "2", label: "YOU WANT TO DO THAT.", f0: 747 },
    { n: "3", label: "AND THIS.", f0: 765 },
  ];
  const outT = smootherstep((f - 787) / 8);
  return (
    <div style={{ position: "absolute", left: 64, top: 648, width: 480, opacity: 1 - outT }}>
      {rows.map((r, i) => {
        const s = popScale(f, r.f0, 12);
        const o = popOpacity(f, r.f0, 6);
        const barFill = smootherstep((f - r.f0 - 6) / 16);
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 16, marginBottom: 18,
            transform: `translateX(${(1 - s) * -60}px) scale(${s})`, opacity: o,
          }}>
            <div style={{
              width: 48, height: 48, background: CARD, border: `2.5px solid ${ACCENT}`,
              transform: "rotate(45deg)", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: softShadow(24, 8, 0.5), borderRadius: 6, flexShrink: 0,
            }}>
              <span style={{ transform: "rotate(-45deg)", fontFamily: ARCHIVO, fontSize: 22, color: INK }}>{r.n}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, color: INK, letterSpacing: 0.5, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>{r.label}</div>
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

/* ---------------- kinetic slam: NO. (strike) -> NOTHING CHANGES. (spoken 26.7-28.0s) ---------------- */
export const NothingChanges: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 798 || f > 852) return null;
  const noS = popScale(f, 800, 10);
  const strike = smootherstep((f - 808) / 7);
  const bigS = popScale(f, 822, 12);
  const bigO = popOpacity(f, 822, 6);
  const outT = smootherstep((f - 844) / 8);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", paddingBottom: 390, opacity: 1 - outT }}>
      <div style={{ transform: `scale(${noS})`, position: "relative", alignSelf: "center" }}>
        <span style={{ fontFamily: ARCHIVO, fontSize: 88, color: INK, textShadow: softShadow(30, 10, 0.65) }}>NO.</span>
        <div style={{
          position: "absolute", top: "52%", left: "-6%", width: `${strike * 112}%`, height: 10,
          background: ACCENT, transform: "rotate(-6deg)", borderRadius: 5,
        }} />
      </div>
      <div style={{
        transform: `scale(${bigS})`, opacity: bigO, fontFamily: ARCHIVO, fontSize: 54,
        color: INK, textAlign: "center", lineHeight: 1.12, textShadow: softShadow(30, 10, 0.65),
        marginTop: 16,
      }}>NOTHING<br /><span style={{ color: ACCENT }}>CHANGES.</span></div>
      {f >= 822 && f < 825 && <AbsoluteFill style={{ background: ACCENT, opacity: 0.4 }} />}
    </AbsoluteFill>
  );
};

/* ---------------- T6 pseudo-UI bubbles (near-verbatim transcript content) ---------------- */
const Bubble: React.FC<{ text: string; f0: number; f1: number; y: number; right?: boolean; tag: string }> =
({ text, f0, f1, y, right, tag }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const hop = parabolicHop(f, f0, 20);
  const s = popScale(f, f0, 16);
  const outT = smootherstep((f - (f1 - 10)) / 10);
  return (
    <div style={{
      position: "absolute", [right ? "right" : "left"]: 26, top: y,
      transform: `translateY(${(1 - hop) * 26}px) scale(${s})`, opacity: (1 - outT) * popOpacity(f, f0, 6),
      maxWidth: 246,
    }}>
      <div style={{
        background: CARD, borderRadius: right ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        padding: "12px 18px", boxShadow: softShadow(26, 10, 0.42),
        borderRight: right ? `4px solid ${ACCENT}` : undefined,
        borderLeft: right ? undefined : `4px solid ${ACCENT}`,
      }}>
        <div style={{ fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 12, color: DIM, letterSpacing: 2, marginBottom: 4 }}>{tag}</div>
        <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 19, color: INK, lineHeight: 1.3 }}>{text}</div>
      </div>
    </div>
  );
};

export const BubblePops1: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 296 || f > 462) return null;
  return (
    <>
      <Bubble text="great business idea, bro" f0={300} f1={440} y={400} right tag="DM" />
      <Bubble text="huge launch plan, let's talk" f0={330} f1={452} y={496} right tag="DM" />
      <Bubble text="great idea… no action" f0={360} f1={462} y={592} right tag="DM" />
    </>
  );
};

export const BubblePops2: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1558 || f > 1742) return null;
  return (
    <>
      <Bubble text="I don't feel good in my body" f0={1566} f1={1710} y={400} right tag="COMMENT" />
      <Bubble text="what's the first step?" f0={1620} f1={1726} y={496} tag="COMMENT" />
      <Bubble text="I'm really motivated, but…" f0={1674} f1={1742} y={592} right tag="COMMENT" />
    </>
  );
};

/* ---------------- T6 before/after arrow: TALK -> DO (spoken 42.1-44.8s) ---------------- */
export const BeforeAfter: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1263 || f > 1352) return null;
  const s = popScale(f, 1266, 14);
  const arrow = smootherstep((f - 1276) / 14);
  const outT = smootherstep((f - 1342) / 10);
  return (
    <div style={{
      position: "absolute", left: 60, top: 655, width: 600, opacity: (1 - outT) * popOpacity(f, 1266, 6),
      transform: `scale(${s})`,
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 20,
        background: CARD, borderRadius: 20, padding: "26px 26px", boxShadow: softShadow(40, 14, 0.5),
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 13, color: DIM, letterSpacing: 3 }}>BEFORE</div>
          <div style={{ fontFamily: ARCHIVO, fontSize: 42, color: INK, opacity: 0.55, textDecoration: "line-through", textDecorationColor: ACCENT }}>TALK</div>
        </div>
        <svg width={110} height={40} viewBox="0 0 110 40">
          <line x1={4} y1={20} x2={4 + 90 * arrow} y2={20} stroke={ACCENT} strokeWidth={7} strokeLinecap="round" />
          {arrow > 0.85 && <polygon points="96,8 108,20 96,32" fill={ACCENT} />}
        </svg>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 13, color: DIM, letterSpacing: 3 }}>AFTER</div>
          <div style={{ fontFamily: ARCHIVO, fontSize: 42, color: ACCENT }}>DO</div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- T6 circular counter: 0 -> 100 ACTION (spoken 48.9-51.5s) ---------------- */
export const CounterRing: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1468 || f > 1552) return null;
  const s = popScale(f, 1470, 14);
  const p = smootherstep((f - 1476) / 48);
  const outT = smootherstep((f - 1544) / 8);
  const R = 76, C = 2 * Math.PI * R;
  const pct = Math.round(p * 100);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: 588, display: "flex", justifyContent: "center",
      opacity: (1 - outT) * popOpacity(f, 1470, 6), transform: `scale(${s})`,
    }}>
      <div style={{
        width: 200, height: 200, borderRadius: "50%", background: "#0A0A0A",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: softShadow(44, 16, 0.55), position: "relative",
      }}>
        <svg width={200} height={200} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
          <circle cx={100} cy={100} r={R} stroke="rgba(255,255,255,0.14)" strokeWidth={11} fill="none" />
          <circle cx={100} cy={100} r={R} stroke={ACCENT} strokeWidth={11} fill="none"
            strokeDasharray={C} strokeDashoffset={C * (1 - p)} strokeLinecap="round" />
        </svg>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: ARCHIVO, fontSize: 48, color: INK }}>{pct}<span style={{ fontSize: 26, color: DIM }}>%</span></div>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 14, color: ACCENT, letterSpacing: 4, marginTop: 2 }}>ACTION</div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- T8 full-screen quote scene (spoken 58.3-64.0s) ---------------- */
export const QuoteFullscreen: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1747 || f > 1924) return null;
  const g1 = popScale(f, 1752, 14), g2 = popScale(f, 1800, 14), g3 = popScale(f, 1848, 14);
  const o1 = popOpacity(f, 1752, 7), o2 = popOpacity(f, 1800, 7), o3 = popOpacity(f, 1848, 7);
  const underline = smootherstep((f - 1868) / 22);
  const track = (f - 1747) * 0.10;
  const outT = smootherstep((f - 1912) / 12);
  const line = {
    fontFamily: ARCHIVO, fontSize: 50, color: INK, lineHeight: 1.16,
    textShadow: softShadow(34, 12, 0.7),
  };
  return (
    <AbsoluteFill style={{ opacity: 1 - outT }}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.72)" }} />
      <div style={{ position: "absolute", left: 50, right: 46, top: 300, transform: `translateX(${-track}px)` }}>
        <div style={{ ...line, transform: `scale(${g1})`, opacity: o1, transformOrigin: "left center" }}>
          LOOK IN THE<br />MIRROR.
        </div>
        <div style={{
          ...line, fontSize: 40, transform: `scale(${g2})`, opacity: o2, transformOrigin: "left center",
          marginTop: 18, color: DIM,
        }}>
          UNTIL YOU FEEL<br />
          <span style={{ color: ACCENT, fontSize: 48 }}>UNCOMFORTABLE</span>
        </div>
        <div style={{
          ...line, fontSize: 37, transform: `scale(${g3})`, opacity: o3, transformOrigin: "left center",
          marginTop: 18,
        }}>
          THAT'S WHEN YOU<br />ACTUALLY CHANGE
        </div>
        <div style={{
          height: 8, width: `${underline * 86}%`, background: ACCENT, marginTop: 26,
          borderRadius: 4, boxShadow: `0 0 24px ${ACCENT}55`,
        }} />
      </div>
      {f >= 1752 && f < 1755 && <AbsoluteFill style={{ background: ACCENT, opacity: 0.38 }} />}
    </AbsoluteFill>
  );
};

/* ---------------- T8 graph: glowing grid + ball - callback thesis (spoken 68.6-76.3s) ---------------- */
export const BarsGraph: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 2068 || f > 2284) return null;
  const s = popScale(f, 2070, 14);
  const barA = smootherstep((f - 2082) / 90);   // pain of staying: rises HIGH (red, desired)
  const barB = smootherstep((f - 2082) / 60);   // fear of changing: stays LOW (dim)
  const outT = smootherstep((f - 2276) / 8);
  const ball = { x: 105, y: 106 - 109 * barA }; // rides the red rising bar top
  return (
    <div style={{
      position: "absolute", left: 60, top: 648, width: 600, height: 290, opacity: (1 - outT) * popOpacity(f, 2070, 6),
      transform: `scale(${s})`,
    }}>
      <div style={{
        width: "100%", height: "100%", borderRadius: 20,
        background: "linear-gradient(180deg, #1B1C22 0%, #101114 100%)",
        boxShadow: softShadow(44, 16, 0.55), padding: "22px 28px", overflow: "hidden",
      }}>
        <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 20, color: INK, lineHeight: 1.3 }}>
          The <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", color: ACCENT }}>pain</span> of staying the same
          has to be stronger than the fear of changing.
        </div>
        <div style={{ position: "relative", width: "100%", height: 140, marginTop: 16 }}>
          <svg width={544} height={140} style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((i) => (
              <line key={`h${i}`} x1={0} y1={22 + i * 45} x2={544} y2={22 + i * 45}
                stroke="rgba(255,255,255,0.10)" strokeWidth={1} />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={`v${i}`} x1={34 + i * 119} y1={0} x2={34 + i * 119} y2={140}
                stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
            ))}
          </svg>
          <div style={{
            position: "absolute", left: 50, bottom: 0, width: 110, height: `${14 + barA * 78}%`,
            background: ACCENT, borderRadius: "10px 10px 0 0", boxShadow: `0 0 30px ${ACCENT}66`,
          }} />
          <div style={{
            position: "absolute", left: 296, bottom: 0, width: 110, height: `${10 + barB * 26}%`,
            background: "rgba(255,255,255,0.40)", borderRadius: "10px 10px 0 0",
          }} />
          <div style={{
            position: "absolute", left: ball.x - 13, top: ball.y - 13, width: 26, height: 26,
            borderRadius: "50%", background: INK, boxShadow: "0 0 20px rgba(255,255,255,0.8)",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 17, color: ACCENT }}>STAYING THE SAME</div>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 700, fontSize: 17, color: INK, opacity: 0.85 }}>CHANGING</div>
        </div>
      </div>
    </div>
  );
};
