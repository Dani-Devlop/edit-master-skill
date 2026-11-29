// PHASE 43 EDIT#2 - F15 VOLT PERSONAL-BRAND applied to grey-sweat talk-head (v43)
// Learned ref: off-white grid canvas + VOLT/lime accent + black cards; pink/magenta ONLY
// inside the IG avatar-ring gradient. E1 confetti+lockup (face-safe upper zone) / E2 IG
// profile card over BLURRED footage + focus pull + volt halftone (NO invented handle/
// verified/stats - niche+bio from transcript only) / E3 zoom-through shrink-to-card /
// E4 sparkle-bullet listicle on white grid (active word VOLT+glow, inactive grey, serif
// italic) / E5 floating black quote-cards w/ depth-of-field. Karaoke = proven T2 two-font
// system, volt highlighter, safe-zone + scrim, auto-fit. ONE accent = volt. loudnorm after.
// Timeline master: src speech + 2.2s cold-open shift; scenes re-cut on transcript windows.
import React from "react";
import {
  AbsoluteFill, Audio, Composition, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import data from "./volt_words.json";
import {
  W, H, FPS, VOLT, IG_RING, INK_D, GRAY_TXT, CARD_DARK,
  INTER, MONTSERRAT, ARCHIVO, PLAYFAIR, MONO, FONT_FACES,
  popScale, popOpacity, smootherstep, clamp, softShadow,
} from "./theme43";
import { PixelConfetti, Tape, HalftoneGrid, GridCanvas, Sparkle } from "./refvocab";

const VIDEO = staticFile("media/talkhead.mp4");
const AVATAR = staticFile("avatar.png");
const MASTER_FRAMES = 1372; // 45.73s @30fps
const F = (sec: number) => Math.round(sec * FPS);
const OFFSET = data.offset as number; // 2.2s cold-open shift
const KEYWORDS = new Set<string>(data.keywords as string[]);

const isKeyword = (w: string) => KEYWORDS.has(w.toLowerCase().replace(/[^a-z]/g, ""));

/* ---- grade: natural skin kept + subtle grain/halation/vignette (proven T10) ---- */
const Grade: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse 140% 120% at 50% 40%, rgba(255,244,140,0.04) 0%, rgba(0,0,0,0) 48%)",
        mixBlendMode: "screen",
      }} />
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse 145% 125% at 50% 45%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.20) 100%)",
      }} />
      <div style={{ position: "absolute", inset: -256, opacity: 0.045,
        backgroundImage: `url(${staticFile("noise.png")})`, backgroundRepeat: "repeat",
        transform: `translate(${(f * 7) % 512}px, ${(f * 13) % 512}px)` }} />
    </AbsoluteFill>
  );
};

/* ---- A-roll footage: ONE Sequence 66-1310 (local frame = src frame), camera from absolute f ---- */
const ARollFootage: React.FC = () => {
  const f = useCurrentFrame(); // local (f_local = master - 66)
  const m = f + 66;            // master frame
  const t = m / 30;
  const zoom = 1.0 + 0.045 * (0.5 - 0.5 * Math.cos(clamp(t / 11, 0, 1) * Math.PI * 2));
  const drift = Math.sin(t * 0.9) * 6;
  return (
    <AbsoluteFill style={{ background: "#101010", justifyContent: "center", alignItems: "center" }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden",
        transform: `scale(${zoom}) translate(${drift}px, 0)`,
      }}>
        <OffthreadVideo src={VIDEO} startFrom={0} playbackRate={1.0}
          style={{ filter: "saturate(1.04) contrast(1.02)" }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---- T2 karaoke captions, volt highlighter (proven two-font system) ---- */
const Karaoke: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  // suppression: scene text carries the words (card/listicle/quote-cards/outro)
  const SUPPRESS: Array<[number, number]> = [
    [0, 2.2], [8.6, 21.7], [25.0, 39.2], [43.67, 45.73],
  ];
  for (const [a, b] of SUPPRESS) if (t >= a && t <= b) return null;
  const st = (f - 66) / 30; // source time
  const all = data.words as Array<{ word: string; start: number; end: number }>;
  const idx = all.findIndex((w) => w.start - OFFSET > st + 0.02);
  const cur = idx < 0 ? all.length - 1 : Math.max(0, idx - 1);
  const lo = Math.max(0, cur - 4);
  const win = all.slice(lo, Math.min(all.length, lo + 8));
  if (win.length === 0) return null;
  const fs = 40;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", paddingBottom: 300 }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 460,
        background: "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 100%)", pointerEvents: "none" }} />
      <div style={{
        display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 8px",
        maxWidth: 604, margin: "0 auto", padding: "16px 24px",
        background: "rgba(8,8,8,0.55)", borderRadius: 18, backdropFilter: "blur(6px)",
        boxShadow: softShadow(40, 12, 0.5),
      }}>
        {win.map((w, i) => {
          const sA = w.start - OFFSET, eA = w.end - OFFSET;
          const act = st >= sA && st <= eA + 0.12;
          const upcoming = st < sA;
          const kw = isKeyword(w.word);
          const born = popScale(f, F(sA + OFFSET), 9);
          return (
            <span key={i} style={{
              fontFamily: kw ? PLAYFAIR : INTER,
              fontStyle: kw ? "italic" : "normal",
              fontWeight: 800,
              fontSize: kw ? fs + 6 : fs,
              color: act ? "#101010" : "#FFFFFF",
              opacity: upcoming ? 0.5 : 1,
              background: act ? VOLT : "transparent",
              borderRadius: 8, padding: "0 8px",
              transform: `scale(${act ? 1.08 : born})`,
              lineHeight: 1.28,
              textShadow: act ? "none" : "0 2px 10px rgba(0,0,0,0.55)",
            }}>{w.word}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---- E1 cold-open: hook replay + pixel-confetti volt burst + lockup (face-safe upper) ---- */
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 65) return null;
  const inn = popScale(f, 6, 14);
  const o = popOpacity(f, 6, 6);
  const outT = smootherstep((f - 58) / 7);
  const z = 1.02 + 0.05 * (f / 66);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", transform: `scale(${z})` }}>
        <OffthreadVideo src={VIDEO} startFrom={F(1.28)} playbackRate={1.0} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0) 40%)" }} />
      <PixelConfetti f0={14} color={VOLT} n={10} y0={40} yMax={206} burst />
      <PixelConfetti f0={16} color={VOLT} n={10} y0={610} yMax={1000} burst />
      <div style={{
        position: "absolute", left: 0, right: 0, top: 58, textAlign: "center",
        opacity: o * (1 - outT), transform: `scale(${inn})`, transformOrigin: "center top",
      }}>
        <div style={{
          fontFamily: MONO, fontSize: 17, color: "#FFFFFF", letterSpacing: 7, marginBottom: 8,
          textShadow: "0 3px 14px rgba(0,0,0,0.8)", opacity: 0.92,
        }}>HIS INSTAGRAM STORY</div>
        <div style={{ transform: "rotate(-2deg)", lineHeight: 1.02 }}>
          <span style={{
            fontFamily: ARCHIVO, fontSize: 76, color: "#FFFFFF", letterSpacing: -0.5,
            textShadow: "0 6px 30px rgba(0,0,0,0.75), 0 2px 8px rgba(0,0,0,0.8)",
          }}>FELT </span>
          <span style={{ position: "relative", display: "inline-block" }}>
            <span style={{
              position: "absolute", left: -8, right: -8, top: "14%", height: "72%",
              background: VOLT, opacity: 0.9, borderRadius: 5,
              transform: `scaleX(${smootherstep((f - 18) / 10)})`, transformOrigin: "left center",
            }} />
            <span style={{
              position: "relative", fontFamily: ARCHIVO, fontSize: 76,
              color: f >= 26 ? "#101010" : "#FFFFFF",
              letterSpacing: -0.5, textShadow: f >= 26 ? "none" : "0 6px 30px rgba(0,0,0,0.75)",
            }}>STUCK.</span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- E2 IG profile card: dark rounded + avatar volt-pink ring; niche/bio from transcript ONLY ---- */
const ProfileCard: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 258 || f > 390) return null;
  const s = popScale(f, 262, 16);
  const outT = smootherstep((f - 382) / 8);
  const pull = smootherstep((f - 262) / 44);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{
        backdropFilter: `blur(${34 - 22 * pull}px)`,
        background: "rgba(8,9,12,0.42)",
      }} />
      <HalftoneGrid f0={262} color={VOLT} opacity={0.14} size={15} />
      <div style={{
        position: "absolute", left: 110, top: 330, width: 500,
        opacity: (1 - outT) * popOpacity(f, 262, 6),
        transform: `translateY(${(1 - s) * 46}px) scale(${s})`,
      }}>
        <div style={{
          background: CARD_DARK, borderRadius: 30, padding: "30px 30px 26px", textAlign: "center",
          boxShadow: softShadow(50, 20, 0.6), border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div style={{
            width: 128, height: 128, borderRadius: "50%", margin: "0 auto 6px",
            padding: 5, background: IG_RING, boxShadow: "0 0 26px rgba(216,243,74,0.28)",
          }}>
            <div style={{ width: 118, height: 118, borderRadius: "50%", overflow: "hidden", background: "#1A1A1A" }}>
              <Img src={AVATAR} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 12%" }} />
            </div>
          </div>
          <div style={{
            fontFamily: MONTSERRAT, fontWeight: 700, fontSize: 13, color: VOLT,
            letterSpacing: 3.5, marginTop: 12,
          }}>AUSTRALIAN CREATOR · FREELANCER</div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.10)", margin: "16px 24px" }} />
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 19, color: "#FFFFFF", lineHeight: 1.42, padding: "0 6px" }}>
            <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", color: VOLT }}>&ldquo;</span>
            I want an audience that actually makes sense.
            <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", color: VOLT }}>&rdquo;</span>
          </div>
          <div style={{
            marginTop: 16, fontFamily: MONO, fontSize: 12, color: "rgba(255,255,255,0.55)",
            letterSpacing: 2,
          }}>FROM HIS OWN WORDS</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- E3 zoom-through: footage shrinks to rounded-rect card on white grid canvas ---- */
const ShrinkThrough: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 390 || f > 450) return null;
  const p = smootherstep((f - 392) / 46);
  const wCard = 720 - 390 * p;
  const hCard = 1280 - 735 * p;
  const yCard = 240 * p;
  const tapeIn = smootherstep((f - 424) / 12);
  return (
    <AbsoluteFill>
      <div style={{ opacity: p }}><GridCanvas /></div>
      <div style={{
        position: "absolute", left: (W - wCard) / 2, top: yCard, width: wCard, height: hCard,
        borderRadius: 26 * p, overflow: "hidden",
        boxShadow: `0 ${24 * p}px ${60 * p}px rgba(0,0,0,${0.5 * p})`,
      }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <OffthreadVideo src={VIDEO} startFrom={F(10.8)} playbackRate={1.0} style={{ filter: "saturate(1.04)" }} />
        </div>
      </div>
      {tapeIn > 0 && (
        <div style={{
          position: "absolute", left: 0, right: 0, top: 1046, textAlign: "center", opacity: tapeIn,
        }}>
          <Tape f0={424} color={VOLT} h={44} tilt={-2}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 38, color: "#101010" }}>SINCE I STARTED&hellip;</span>
          </Tape>
        </div>
      )}
      <Sparkle f0={430} x={96} y={1078} size={26} color={INK_D} />
      <Sparkle f0={438} x={598} y={1022} size={22} color={VOLT} />
    </AbsoluteFill>
  );
};

/* ---- E4 sparkle-bullet listicle on white grid (active word VOLT+glow, inactive grey) ---- */
const voltWord = (t: string) => (
  <span style={{ color: "#B9CF1E", textShadow: "0 2px 10px rgba(21,21,21,0.35)", fontFamily: ARCHIVO }}>{t}</span>
);
const inkWord = (t: string) => <span style={{ color: INK_D }}>{t}</span>;
const serifWord = (t: string) => (
  <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 600, color: INK_D }}>{t}</span>
);

const SparkleList: React.FC<{ f0: number; f1: number; heading: string;
  rows: Array<{ rich: React.ReactNode; f0: number }>; tape?: { text: string; f0: number } }> =
({ f0, f1, heading, rows, tape }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const outT = smootherstep((f - (f1 - 8)) / 8);
  return (
    <AbsoluteFill style={{ opacity: 1 - outT }}>
      <GridCanvas />
      <div style={{ position: "absolute", left: 56, top: 92, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{
          width: 74, height: 74, borderRadius: "50%", padding: 4, background: IG_RING,
          boxShadow: "0 0 22px rgba(216,243,74,0.35)",
        }}>
          <div style={{ width: 66, height: 66, borderRadius: "50%", overflow: "hidden", background: "#1A1A1A" }}>
            <Img src={AVATAR} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 12%" }} />
          </div>
        </div>
        <div style={{ fontFamily: ARCHIVO, fontSize: 40, color: INK_D, letterSpacing: 0.5, lineHeight: 1.05 }}>
          {heading}
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 232, width: 604 }}>
        {rows.map((r, i) => {
          const s = popScale(f, r.f0, 13);
          const o = popOpacity(f, r.f0, 6);
          return (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 36,
              transform: `translateX(${(1 - s) * -56}px) scale(${s})`, opacity: o, transformOrigin: "left center",
            }}>
              <div style={{ width: 34, flexShrink: 0, position: "relative", height: 46 }}>
                <Sparkle f0={r.f0} x={2} y={8} size={30} color={INK_D} />
              </div>
              <div style={{
                fontFamily: INTER, fontWeight: 800, fontSize: 29, color: GRAY_TXT,
                lineHeight: 1.26, flex: 1, paddingTop: 4,
              }}>{r.rich}</div>
            </div>
          );
        })}
      </div>
      {tape && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 250, textAlign: "center" }}>
          <Tape f0={tape.f0} color={VOLT} h={44} tilt={-1.6}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 34, color: "#101010" }}>{tape.text}</span>
          </Tape>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---- E5 floating black quote-cards with depth-of-field (parallax drift) ----
   Quotes are the speaker's OWN transcript lines; NO invented numbers. ---- */
const serifLight = (t: string) => (
  <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 600, color: "#F1EFE6" }}>{t}</span>
);

const FloatCards: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 750 || f > 978) return null;
  const cards = [
    { q: <>Interested in {serifLight("what I\u2019m creating")}</>, f0: 772, x: 40, y: 296, tilt: -2.2, sc: 1.0 },
    { q: <>Creator <span style={{ color: VOLT }}>&amp;</span> freelancer</>, f0: 858, x: 226, y: 452, tilt: 1.6, sc: 1.04 },
    { q: <>Not a {voltWord("VANITY")} number</>, f0: 896, x: 52, y: 618, tilt: -1.4, sc: 0.98 },
  ];
  const outT = smootherstep((f - 970) / 8);
  return (
    <AbsoluteFill style={{ opacity: 1 - outT }}>
      {cards.map((c, i) => {
        const s = popScale(f, c.f0, 14);
        const o = popOpacity(f, c.f0, 6);
        const drift = Math.sin(f * 0.045 + i * 2.1) * 7;
        return (
          <div key={i} style={{
            position: "absolute", left: c.x, top: c.y, width: 470 - i * 26,
            transform: `translateY(${drift}px) rotate(${c.tilt}deg) scale(${s * c.sc})`,
            opacity: o,
          }}>
            <div style={{
              background: CARD_DARK, borderRadius: 22, padding: "18px 22px",
              boxShadow: softShadow(42, 16, 0.55), display: "flex", alignItems: "center", gap: 14,
            }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", padding: 3, background: IG_RING, flexShrink: 0 }}>
                <div style={{ width: 46, height: 46, borderRadius: "50%", overflow: "hidden", background: "#1A1A1A" }}>
                  <Img src={AVATAR} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 12%" }} />
                </div>
              </div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 23, color: "#FFFFFF", lineHeight: 1.3 }}>
                {c.q}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---- outro: white grid end card, volt tape wordmark + confetti, loop cue ---- */
const OutroVolt: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 1310) return null;
  const inn = popScale(f, 1314, 14);
  const o = popOpacity(f, 1314, 6);
  const strike = smootherstep((f - 1328) / 9);
  const grow = popScale(f, 1338, 14);
  const growO = popOpacity(f, 1338, 6);
  return (
    <AbsoluteFill>
      <GridCanvas />
      <PixelConfetti f0={1318} color={VOLT} n={14} y0={110} yMax={640} />
      <div style={{
        position: "absolute", left: 0, right: 0, top: 420, textAlign: "center",
        opacity: o, transform: `scale(${inn})`,
      }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <span style={{
            fontFamily: ARCHIVO, fontSize: 80, color: GRAY_TXT, letterSpacing: 0,
            textDecoration: "line-through", textDecorationColor: VOLT, textDecorationThickness: 7,
          }}>FELT STUCK</span>
          <span style={{
            position: "absolute", left: "6%", top: "44%", width: `${strike * 88}%`, height: 8,
            background: VOLT, borderRadius: 4,
          }} />
        </div>
        <div style={{
          fontFamily: ARCHIVO, fontSize: 104, color: INK_D, marginTop: 20,
          opacity: growO, transform: `scale(${grow})`, letterSpacing: -1,
        }}>
          <span style={{ color: "#B9CF1E", textShadow: "0 2px 12px rgba(21,21,21,0.3)" }}>GROWING</span>.
        </div>
        <div style={{ marginTop: 26, fontFamily: MONO, fontSize: 15, color: "#6B6860", letterSpacing: 4 }}>
          REPLAY FROM THE HOOK
        </div>
      </div>
      <Sparkle f0={1332} x={120} y={370} size={30} color={VOLT} />
      <Sparkle f0={1344} x={584} y={690} size={26} color={INK_D} />
    </AbsoluteFill>
  );
};

/* ---- master composition ---- */
export const VoltReel43: React.FC = () => {
  const f = useCurrentFrame();
  const cardsBlur = f >= 750 && f <= 978;
  return (
    <AbsoluteFill style={{ background: "#101010" }}>
      <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
      {/* A-roll footage runs continuously 66-1310 (local timeline = source timeline) */}
      <Sequence from={66} durationInFrames={1244}>
        <ARollFootage />
      </Sequence>
      {f < 66 && <ColdOpen />}
      {f >= 258 && f <= 390 && <ProfileCard />}
      {f >= 390 && f <= 450 && <ShrinkThrough />}
      {f > 450 && f <= 651 && (
        <SparkleList f0={450} f1={651} heading="WHAT CHANGED"
          rows={[
            { f0: 466, rich: <>Then I found {voltWord("VIRALIZED")}</> },
            { f0: 504, rich: <>More than {voltWord("TRIPLED")} my followers</> },
            { f0: 566, rich: <>The {serifWord("right")} {inkWord("type")} of accounts</> },
          ]}
          tape={{ text: "RIGHT ACCOUNTS", f0: 560 }} />
      )}
      {cardsBlur && (
        <AbsoluteFill style={{
          backdropFilter: "blur(26px) grayscale(0.55)",
          background: "rgba(18,18,16,0.40)",
        }} />
      )}
      {cardsBlur && <FloatCards />}
      {f > 978 && f <= 1176 && (
        <SparkleList f0={978} f1={1176} heading="WHO IT'S FOR"
          rows={[
            { f0: 994, rich: <>An audience that {voltWord("MAKES SENSE")}</> },
            { f0: 1104, rich: <>Aussie {inkWord("creators")}</> },
            { f0: 1146, rich: <>{serifWord("Freelancers")} &amp; small businesses</> },
          ]} />
      )}
      {f > 1176 && f < 1310 && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 620, textAlign: "center" }}>
          <Tape f0={1230} color={VOLT} h={46} tilt={-1.8}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 34, color: "#101010" }}>GIVING VIRALIZED A GO</span>
          </Tape>
        </div>
      )}
      {f >= 1310 && <OutroVolt />}
      <Karaoke />
      <Grade />
    </AbsoluteFill>
  );
};

export const RemotionRoot43Volt: React.FC = () => (
  <Composition
    id="VoltReel43"
    component={VoltReel43}
    durationInFrames={MASTER_FRAMES}
    fps={FPS}
    width={W}
    height={H}
  />
);
