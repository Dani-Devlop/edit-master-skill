// PHASE 51 - v51-B: SAME footage/timeline/words as v51-A, SECOND style from GENRE_INDEX:
// v39 ref-pixel-worlds (order form: ref->v39). Proposed styles: B1 = v39 ref-pixel worlds
// (DELIVERED as B), B2 = F16 animated-story explainer cut (logged, not rendered: F16 needs
// its own generated 2D-ink asset pass; chosen default per F5 instruction = v39 OR F16).
// World grammar (v39 discipline, ONE accent per world):
//   W1 DARK-RED terminal world: hook f0-90 + quote f660-780 - mono type, scramble-decode
//      lockup (<=0.4s), red accent #E02020, pixel starburst nodes, white brackets.
//   LIVE karaoke: natural footage + dark plates, active word black-on-red, keywords mono
//      bold with red underline (no serif here - world voice is terminal).
//   W2 WHITE+VOLT pixel world: listicle f450-660 + outro f1128-1332 - grid canvas, volt
//      accent, pixel confetti, mono brackets; card ring volt; avatar-ring = volt-only.
// Shared with A (F18 floor keeps applying): F1 card window (crop 8/222/0.54), F2 mode
// dwell + zoom-through switches, F3 dense landing + replay tape, whip/blur world
// transitions (v39 "no hard cuts between worlds").
import React from "react";
import {
  AbsoluteFill, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import wordsData from "./volt_words50.json";
import geoData from "./volt_geometry51.json";
import musicData from "./music_manifest51b.json";
import {
  W, FPS, VOLT, INK_D, GRAY_TXT, CARD_DARK,
  INTER, ARCHIVO, MONO, FONT_FACES,
  popScale, popOpacity, smootherstep, clamp, softShadow,
} from "./theme45";
import { Tape, GridCanvas, PixelConfetti, Sparkle, ScrambleText, rnd } from "./refvocab";

const VIDEO = staticFile("media/source_prepped.mp4");
const RED = "#E02020"; // W1 single accent (v39 F3 dark-red world)

type Word = { word: string; start: number; end: number };
type Chunk = { words: Word[]; start: number; end: number; mf0: number; mf1: number; visible: boolean };
const CHUNKS = (wordsData.chunks as unknown as Chunk[]).filter((c) => c.visible);
const KEYWORDS = new Set<string>((wordsData.keywords as string[]).map((k) => k.toLowerCase().replace(/[^a-z]/g, "")));
const isKeyword = (w: string) => KEYWORDS.has(w.toLowerCase().replace(/[^a-z]/g, ""));
const SEC = wordsData.sections as { hook_end: number; canvas1: number[]; quote: number[]; outro_f: number; master_frames: number };
const BPM = (musicData as { bpm: number }).bpm;
const BEAT_F = 60 / BPM * FPS;

const SWITCHES: number[] = (geoData as { mode_switches: number[] }).mode_switches;
const voltWord = (t: string) => <span style={{ color: VOLT, fontFamily: ARCHIVO }}>{t}</span>;
const inkWord = (t: string) => <span style={{ color: INK_D }}>{t}</span>;
const monoWord = (t: string) => <span style={{ fontFamily: MONO, fontWeight: 700, color: INK_D }}>{t}</span>;

/* ---- F2 zoom-through transition (same as A) ---- */
const ZoomThrough: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  let amp = 0;
  for (const s of SWITCHES) {
    const d = Math.abs(f - s);
    if (d <= 3) amp = Math.max(amp, 1 - d / 3);
  }
  const scale = 1 + 0.10 * amp;
  const blur = 7 * amp;
  return (
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden",
      transform: `scale(${scale})`,
      filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
    }}>{children}</div>
  );
};

/* ---- pixel starburst node cluster (v39 F3 world, deterministic) ---- */
const PixelBurst: React.FC<{ x: number; y: number; n?: number; color?: string; f0: number; span?: number }> =
({ x, y, n = 14, color = RED, f0, span = 26 }) => {
  const f = useCurrentFrame();
  if (f < f0) return null;
  const t = clamp((f - f0) / span, 0, 1);
  const e = smootherstep(t);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const ang = rnd(i * 3.7) * Math.PI * 2;
        const dist = (14 + rnd(i * 5.1) * 52) * e;
        const size = 4 + Math.floor(rnd(i * 2.3) * 7);
        const op = (1 - t * 0.55) * 0.9;
        return (
          <div key={i} style={{
            position: "absolute", left: x + Math.cos(ang) * dist, top: y + Math.sin(ang) * dist * 0.8,
            width: size, height: size, background: color, opacity: op,
            transform: `rotate(${f * 0.8 + i * 24}deg)`,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---- A-roll (identical to A) ---- */
const ARoll: React.FC = () => {
  const f = useCurrentFrame();
  const PI = geoData.power_interrupt as { frames: number[]; push_to: number };
  const QP = geoData.quote_plate as { mf0: number; mf1: number };
  let scale = 1.0;
  if (f >= PI.frames[0] && f < PI.frames[1]) {
    const t = smootherstep((f - PI.frames[0]) / 18);
    scale = 1 + (PI.push_to - 1) * t;
  } else if (f >= PI.frames[1] && f < PI.frames[1] + 12) {
    const t = smootherstep((f - PI.frames[1]) / 12);
    scale = PI.push_to + (1 - PI.push_to) * t;
  } else if (f >= QP.mf0 && f < QP.mf1) {
    scale = 1.04;
  }
  const breathe = 1 + 0.012 * Math.sin((2 * Math.PI * f) / (3.2 * FPS));
  const A = scale * breathe;
  return (
    <AbsoluteFill style={{ background: "#101010" }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden",
        transform: `scale(${A})`, transformOrigin: "50% 40%",
      }}>
        <OffthreadVideo src={VIDEO} startFrom={0} playbackRate={1.0} />
      </div>
    </AbsoluteFill>
  );
};

/* ---- S1 hook: W1 terminal world - dark plate + red kicker + scramble-decode ---- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 90) return null;
  const o = popOpacity(f, 4, 6);
  const outT = f > 78 ? smootherstep((f - 78) / 10) : 0;
  const hp = (geoData.live as { hook_plate: { top: number; h: number; max_w: number } }).hook_plate;
  const hitBeat = clamp((f - 0) / BEAT_F, 0, 1);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{
        position: "absolute", left: 0, right: 0, top: hp.top, display: "flex", justifyContent: "center",
        opacity: o * (1 - outT), transform: `scale(${popScale(f, 4, 13) * (1 + 0.03 * (1 - hitBeat))})`,
        transformOrigin: "center top",
      }}>
        <div style={{
          maxWidth: 504, padding: "10px 20px 12px", borderRadius: 12,
          background: "rgba(10,10,10,0.66)", backdropFilter: "blur(6px)",
          boxShadow: softShadow(30, 12, 0.5), textAlign: "center",
          borderTop: `2px solid ${RED}`,
        }}>
          <div style={{
            fontFamily: MONO, fontSize: 12, color: RED, letterSpacing: 5, marginBottom: 6,
          }}>&gt; GOOD MORNING_</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#FFFFFF", letterSpacing: 1, whiteSpace: "pre" }}>
            <ScrambleText text="BATTLES NOBODY" f0={4} dur={12} />
            <br />
            <span style={{ color: RED }}>
              <ScrambleText text="KNOWS ABOUT" f0={16} dur={12} />
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- karaoke: dark plates, active word black-on-RED, keywords mono bold + red underline ---- */
const MIN_HOLD_HOLD = 0.9;
const Karaoke: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const QP = (geoData.quote_plate as { mf0: number; mf1: number });
  if (f >= QP.mf0 && f < QP.mf1) return null;
  const OUTRO_F = SEC.outro_f;
  const capBand = (geoData.live as { caption_band: number[] }).caption_band;
  const chinOut = (geoData.live as { chin_out: number }).chin_out;
  const PI = geoData.power_interrupt as { frames: number[] };
  const EMPH = f >= PI.frames[0] && f < PI.frames[1];
  let active: Chunk | null = null;
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i];
    const next = CHUNKS[i + 1];
    const showEnd = Math.min(Math.max(c.mf1, c.mf0 + Math.round(MIN_HOLD_HOLD * FPS)), next ? next.mf0 : OUTRO_F);
    if (f >= c.mf0 && f < showEnd) { active = c; break; }
  }
  if (!active) return null;
  const fsFit = Math.floor(464 / (0.56 * Math.max(8, active.words.map((w) => w.word).join(" ").length)));
  let fs = 30;
  for (; fs >= 24; fs--) {
    const boxH = (EMPH ? fs + 6 : fs) * 1.24 + 26;
    if (chinOut + 16 + boxH <= capBand[1] - 2 && fsFit >= fs) break;
  }
  if (fs < 24) fs = 24;
  const fsUse = EMPH ? fs + 6 : fs;
  const boxH = fsUse * 1.24 + 26;
  const boxTop = Math.max(chinOut + 16, capBand[1] - 4 - boxH);
  const born = popOpacity(f, active.mf0, 3);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: boxTop, textAlign: "center", opacity: born, pointerEvents: "none" }}>
      <div style={{
        display: "inline-flex", flexWrap: "nowrap", alignItems: "baseline", gap: 7,
        maxWidth: 548, padding: "13px 22px",
        background: "rgba(10,10,10,0.64)", borderRadius: 14, backdropFilter: "blur(6px)",
        boxShadow: softShadow(30, 10, 0.45), whiteSpace: "nowrap",
        borderBottom: `2px solid rgba(224,32,32,0.55)`,
      }}>
        {active.words.map((w, i) => {
          const act = t >= w.start - 0.02 && t <= w.end + 0.12;
          const kw = isKeyword(w.word);
          const emph = EMPH && w.word.toLowerCase().startsWith("battl");
          return (
            <span key={i} style={{
              fontFamily: MONO, fontWeight: kw ? 700 : 400, fontSize: kw ? fsUse + 3 : fsUse,
              color: emph ? "#101010" : act ? "#101010" : "#FFFFFF",
              opacity: act ? 1 : 0.82,
              background: emph ? RED : act ? RED : "transparent",
              borderBottom: kw && !act ? `3px solid ${RED}` : undefined,
              borderRadius: 6, padding: "0 8px", lineHeight: 1.24,
            }}>{w.word}</span>
          );
        })}
      </div>
    </div>
  );
};

/* ---- THE ONE face element: live rounded card (same F1 window as A; ring color per world) ---- */
type CardCfg = { x: number; y: number; w: number; h: number; radius: number; tilt_deg: number;
  host_src_frame: number; crop: { x: number; y: number; scale_in: number };
  nod?: { scale: number; dur_f: number; lean_px: number }; breath?: { scale: number; period_s: number } };
const LiveCard: React.FC<{ cfg: CardCfg; m0: number; m1: number; rowF0s: number[]; ring?: string; tag?: string }> =
({ cfg, m0, m1, rowF0s, ring = VOLT, tag = "FROM THE EDIT DESK" }) => {
  const f = useCurrentFrame();
  if (f < m0 || f > m1) return null;
  const t = clamp((f - m0) / 16, 0, 1);
  const spring = 0.88 + 0.12 * smootherstep(t) + Math.sin(t * Math.PI) * 0.032;
  const breathe = cfg.breath ? 1 + cfg.breath.scale * (1 - Math.cos((2 * Math.PI * (f - m0)) / (cfg.breath.period_s * FPS))) : 1;
  let nod = 0; let lean = 0;
  const nodCfg = cfg.nod ?? { scale: 0.03, dur_f: 16, lean_px: 10 };
  for (const rf0 of rowF0s) {
    if (f >= rf0 && f < rf0 + nodCfg.dur_f) {
      const tt = (f - rf0) / nodCfg.dur_f;
      nod = Math.max(nod, Math.sin(Math.PI * tt) * nodCfg.scale);
      lean = Math.max(lean, smootherstep(Math.min(tt * 2, 1)) * (1 - smootherstep(Math.max(tt * 2 - 1, 0))) * nodCfg.lean_px);
    }
  }
  const op = popOpacity(f, m0, 4);
  return (
    <div style={{
      position: "absolute", left: cfg.x, top: cfg.y, width: cfg.w, height: cfg.h,
      transform: `translateX(${-lean}px) scale(${spring * breathe * (1 + nod)}) rotate(${cfg.tilt_deg}deg)`,
      transformOrigin: "100% 100%", opacity: op, pointerEvents: "none",
    }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: cfg.radius, overflow: "hidden", background: "#101010",
        boxShadow: `${softShadow(34, 14, 0.4)}, 0 0 0 2px ${ring}`,
      }}>
        <div style={{
          position: "absolute", left: -cfg.crop.x * cfg.crop.scale_in, top: -cfg.crop.y * cfg.crop.scale_in,
          width: W * cfg.crop.scale_in, height: 1280 * cfg.crop.scale_in,
        }}>
          <Sequence from={m0} durationInFrames={m1 - m0 + 1}>
            <OffthreadVideo src={VIDEO} startFrom={cfg.host_src_frame} playbackRate={1.0}
              style={{ width: W * cfg.crop.scale_in, height: 1280 * cfg.crop.scale_in, filter: "saturate(1.02) contrast(1.02)" }} />
          </Sequence>
        </div>
        <div style={{
          position: "absolute", inset: 0, borderRadius: cfg.radius,
          boxShadow: "inset 0 0 0 1px rgba(16,16,16,0.18)", pointerEvents: "none",
        }} />
      </div>
      <div style={{ position: "absolute", left: 12, top: -12 }}>
        <div style={{
          background: ring, color: "#101010", fontFamily: MONO, fontWeight: 700, fontSize: 13,
          letterSpacing: 1.2, padding: "7px 12px", borderRadius: 6, whiteSpace: "nowrap",
          boxShadow: "0 2px 10px rgba(21,21,21,0.16)", transform: "rotate(-1.4deg)",
        }}>{tag}</div>
      </div>
    </div>
  );
};

/* ---- sparkle trail (volt/ink for W2, red/white for W1 usage) ---- */
const SparkleTrail: React.FC<{ f0: number; from: [number, number]; to: [number, number]; c1?: string; c2?: string }> =
({ f0, from, to, c1 = RED, c2 = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f0 + 15) return null;
  return (
    <React.Fragment>
      {[0, 1, 2, 3].map((i) => {
        const t0 = f0 + i * 2;
        if (f < t0 || f > t0 + 9) return null;
        const t = clamp((f - t0) / 8, 0, 1);
        const e = smootherstep(t);
        const x = from[0] + (to[0] - from[0]) * e;
        const y = from[1] + (to[1] - from[1]) * e - Math.sin(Math.PI * t) * 12;
        const size = 9 + i * 2.2;
        const color = i % 2 ? c2 : c1;
        const op = t < 0.8 ? 1 : 1 - (t - 0.8) / 0.2;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{
            position: "absolute", left: x - size / 2, top: y - size / 2,
            opacity: op, transform: `rotate(${f * 0.55 + i * 41}deg)`,
          }}>
            <path d="M12 1 C13.2 7.2 16.8 10.8 23 12 C16.8 13.2 13.2 16.8 12 23 C10.8 16.8 7.2 13.2 1 12 C7.2 10.8 10.8 7.2 12 1 Z" fill={color} />
          </svg>
        );
      })}
    </React.Fragment>
  );
};

/* ---- S4 quote scene: W1 terminal card + red starburst + RED-ring card ---- */
const QuoteScene: React.FC = () => {
  const f = useCurrentFrame();
  const QP = geoData.quote_plate as { y: number; h: number; mf0: number; mf1: number };
  const OC = (geoData.outro as { live_card: CardCfg });
  if (f < QP.mf0 || f > QP.mf1) return null;
  const outT = smootherstep((f - (QP.mf1 - 10)) / 10);
  const inn = popScale(f, QP.mf0 + 2, 14);
  const o = popOpacity(f, QP.mf0 + 2, 6);
  const sweep = smootherstep((f - (QP.mf0 + 26)) / 12);
  return (
    <AbsoluteFill style={{ opacity: 1 - outT, pointerEvents: "none" }}>
      <GridCanvas />
      {/* W1 world backdrop behind the terminal card (dark pixel-grid panel) */}
      <div style={{
        position: "absolute", left: 0, right: 0, top: 300, height: 420,
        background: "linear-gradient(180deg, rgba(16,16,16,0) 0%, rgba(16,16,16,0.10) 18%, rgba(16,16,16,0.10) 82%, rgba(16,16,16,0) 100%)",
      }} />
      <PixelBurst x={96} y={372} f0={QP.mf0 + 16} color={RED} n={16} />
      <PixelBurst x={624} y={560} f0={QP.mf0 + 26} color={RED} n={12} />
      <div style={{
        position: "absolute", left: 70, right: 70, top: 350, opacity: o,
        transform: `scale(${inn})`, transformOrigin: "center",
      }}>
        <div style={{
          background: CARD_DARK, borderRadius: 18, padding: "34px 38px 30px", textAlign: "center",
          boxShadow: softShadow(50, 22, 0.55), border: `1px solid rgba(224,32,32,0.5)`,
        }}>
          <div style={{ fontFamily: MONO, fontSize: 15, color: RED, letterSpacing: 3, marginBottom: 12 }}>&gt; TRANSCRIPT_</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 38, color: "#FFFFFF", lineHeight: 1.2, whiteSpace: "pre" }}>
            <ScrambleText text="TALKING SAVED" f0={QP.mf0 + 4} dur={12} />
            {"\n"}
            <span style={{ color: RED }}>
              <ScrambleText text="LIVES." f0={QP.mf0 + 14} dur={12} />
            </span>
          </div>
          <div style={{ margin: "18px auto 0", width: `${sweep * 62}%`, height: 7, background: RED, borderRadius: 2 }} />
          <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 13, color: "rgba(255,255,255,0.6)", letterSpacing: 3 }}>
            [ FROM THIS MORNING&rsquo;S WALK ]
          </div>
        </div>
      </div>
      <LiveCard cfg={OC.live_card} m0={QP.mf0 + 6} m1={QP.mf1} rowF0s={[]} ring={RED} tag="LIVE - KEEP TALKING" />
    </AbsoluteFill>
  );
};

/* ---- S3 listicle: W2 white+volt pixel world, mono bracket bullets ---- */
const Listicle: React.FC = () => {
  const f = useCurrentFrame();
  const C1 = geoData.canvas1 as { tape: { y: number; text: string }; rows_top: number; row_gap: number;
    row_fs: number; row_f0s: number[]; stagger_frames: number; live_card: CardCfg; trails_from: number[]; trail_to: number[][] };
  const f0 = SEC.canvas1[0]; const f1 = geoData.quote_plate.mf0;
  if (f < f0 || f > f1) return null;
  const outT = smootherstep((f - (f1 - 10)) / 10);
  const inT = Math.min(1, (f - f0) / 12); // F2 entry crossfade
  const rows = [
    <>NEVER GIVE {voltWord("UP")}</>,
    <>IF I CAN DO {monoWord("it")}</>,
    <>YOU CAN {inkWord("DO IT")}</>,
  ];
  return (
    <AbsoluteFill style={{ opacity: (1 - outT) * inT }}>
      <GridCanvas />
      {/* volt halftone strip (same graphics zone as A) */}
      <div style={{
        position: "absolute", left: 43, top: 186, width: 634, height: 100, overflow: "hidden", opacity: 0.5,
        backgroundImage: `radial-gradient(circle, ${VOLT} 1.3px, transparent 1.4px)`, backgroundSize: "15px 15px",
        maskImage: "linear-gradient(105deg, transparent 0%, black 55%, black 100%)",
        WebkitMaskImage: "linear-gradient(105deg, transparent 0%, black 55%, black 100%)",
      }} />
      <div style={{ position: "absolute", left: 56, top: 200 }}>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK_D, marginRight: 10 }}>[</span>
        <span style={{ fontFamily: ARCHIVO, fontSize: 44, color: INK_D, letterSpacing: 0.5 }}>KEEP </span>
        <span style={{
          fontFamily: ARCHIVO, fontSize: 44, color: "#101010", background: VOLT,
          padding: "1px 12px", borderRadius: 9, display: "inline-block",
          boxShadow: "0 2px 10px rgba(21,21,21,0.18)",
        }}>GOING</span>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK_D, marginLeft: 10 }}>]</span>
      </div>
      <div style={{ position: "absolute", left: 60, top: C1.rows_top, width: 560 }}>
        {rows.map((r, i) => {
          const rf0 = C1.row_f0s[i];
          const s = popScale(f, rf0, 10);
          const o = popOpacity(f, rf0, 4);
          return (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 14, marginBottom: C1.row_gap - 46,
              transform: `translateX(${(1 - s) * -56}px) scale(${s})`, opacity: o, transformOrigin: "left center",
            }}>
              <div style={{
                width: 46, flexShrink: 0, height: 46, display: "flex", alignItems: "center", justifyContent: "center",
                background: VOLT, borderRadius: 6, marginTop: 4,
              }}>
                <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#101010" }}>{i + 1}</span>
              </div>
              <div style={{
                fontFamily: MONO, fontWeight: 700, fontSize: C1.row_fs - 2, color: GRAY_TXT,
                lineHeight: 1.26, flex: 1, paddingTop: 8,
              }}>{r}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: C1.tape.y, textAlign: "center" }}>
        <Tape f0={f0 + 12} color={VOLT} h={44} tilt={-1.6}>
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: "#101010" }}>{C1.tape.text}</span>
        </Tape>
      </div>
      {C1.trail_to.map((to, i) => (
        <SparkleTrail key={i} f0={C1.row_f0s[i]} from={C1.trails_from as [number, number]} to={to as [number, number]} c1={VOLT} c2={INK_D} />
      ))}
      <LiveCard cfg={C1.live_card} m0={f0 + 6} m1={f1} rowF0s={C1.row_f0s} ring={VOLT} tag="FROM THE EDIT DESK" />
    </AbsoluteFill>
  );
};

/* ---- avatar-ring B: VOLT-only ring (W2 one-accent discipline) ---- */
const AvatarRingB: React.FC<{ cx: number; top: number; d: number }> = ({ cx, top, d }) => {
  const f = useCurrentFrame();
  const OU = geoData.outro as { mf0: number };
  const s = popScale(f, OU.mf0 + 4, 14);
  const spin = 360 * smootherstep(clamp((f - OU.mf0 - 4) / 40, 0, 1));
  return (
    <div style={{
      position: "absolute", left: cx - d / 2, top, width: d, height: d,
      opacity: popOpacity(f, OU.mf0 + 4, 6),
      transform: `scale(${s}) rotate(${spin}deg)`, transformOrigin: "center",
    }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: `linear-gradient(135deg, ${VOLT} 0%, #F5E04A 100%)`,
        boxShadow: softShadow(24, 10, 0.3),
      }} />
      <div style={{
        position: "absolute", inset: 5, borderRadius: "50%", background: CARD_DARK,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: VOLT, lineHeight: 1 }}>V<span style={{ color: "#FFFFFF" }}>_</span></span>
      </div>
    </div>
  );
};

/* ---- S6 outro: W2 pixel world + F3 DENSE landing + loop reveal ---- */
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const OU = geoData.outro as { halftone_band: { y0: number; y1: number };
    panel: { x: number; y: number; w: number; h: number; radius: number };
    ring: { cx: number; top: number; d: number }; kicker_top: number; text_top: number;
    strike_top: number; mono_top: number; marquee_tape: { y: number; text: string };
    left_sliver: { x: number; y: number; w: number; h: number };
    mf0: number; loop_reveal: number[]; live_card: CardCfg };
  if (f < OU.mf0) return null;
  const inT = Math.min(1, (f - OU.mf0) / 12); // F2 entry crossfade
  const inn = popScale(f, OU.mf0 + 12, 14);
  const o = popOpacity(f, OU.mf0 + 12, 6);
  const strike = smootherstep((f - (OU.mf0 + 26)) / 9);
  const rev0 = OU.loop_reveal[0], rev1 = OU.loop_reveal[1];
  const rev = f >= rev0 ? smootherstep((f - rev0) / (rev1 - rev0)) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: inT * (1 - rev) }}>
      <GridCanvas />
      {/* halftone band y180-300 */}
      <div style={{
        position: "absolute", left: 104, right: 104, top: OU.halftone_band.y0,
        height: OU.halftone_band.y1 - OU.halftone_band.y0, overflow: "hidden", opacity: 0.55,
        backgroundImage: `radial-gradient(circle, ${VOLT} 1.3px, transparent 1.4px)`, backgroundSize: "15px 15px",
        maskImage: "linear-gradient(180deg, transparent 0%, black 22%, black 100%)",
        WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 22%, black 100%)",
      }} />
      {/* dark lockup panel (terminal voice) + volt-only avatar-ring */}
      <div style={{
        position: "absolute", left: OU.panel.x, top: OU.panel.y, width: OU.panel.w, height: OU.panel.h,
        background: CARD_DARK, borderRadius: OU.panel.radius,
        boxShadow: softShadow(50, 22, 0.5), border: "1px solid rgba(216,243,74,0.28)",
      }}>
        <AvatarRingB cx={OU.ring.cx} top={OU.ring.top - OU.panel.y} d={OU.ring.d} />
        <div style={{
          position: "absolute", left: 0, right: 0, top: OU.kicker_top - OU.panel.y, textAlign: "center", opacity: o,
        }}>
          <div style={{ fontFamily: MONO, fontSize: 15, color: "rgba(255,255,255,0.75)", letterSpacing: 5, whiteSpace: "pre" }}>
            <ScrambleText text="YOU GOT THIS" f0={OU.mf0 + 4} dur={12} />
          </div>
        </div>
        <div style={{
          position: "absolute", left: 0, right: 0, top: OU.text_top - OU.panel.y, textAlign: "center",
          opacity: o, transform: `scale(${inn})`, transformOrigin: "center top",
        }}>
          <div style={{ lineHeight: 1.12 }}>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, color: "#FFFFFF", marginRight: 6 }}>[</span>
            <span style={{ fontFamily: ARCHIVO, fontSize: 40, color: "#FFFFFF" }}>HAVE A </span>
            <span style={{
              fontFamily: ARCHIVO, fontSize: 40, color: "#101010", background: VOLT,
              padding: "2px 13px", borderRadius: 10, display: "inline-block",
              boxShadow: "0 3px 14px rgba(21,21,21,0.28)",
            }}>GREAT DAY</span>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, color: "#FFFFFF", marginLeft: 6 }}>]</span>
          </div>
          <div style={{ marginTop: 12, position: "relative", display: "inline-block" }}>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,0.45)", textDecoration: "line-through", textDecorationColor: RED, textDecorationThickness: 6 }}>
              SILENT BATTLES
            </span>
            <span style={{ position: "absolute", left: "6%", top: "46%", width: `${strike * 88}%`, height: 7, background: VOLT, borderRadius: 2 }} />
          </div>
        </div>
        <div style={{
          position: "absolute", left: 0, right: 0, top: OU.mono_top - OU.panel.y, textAlign: "center", opacity: o,
        }}>
          <div style={{ fontFamily: MONO, fontSize: 14, color: "rgba(255,255,255,0.55)", letterSpacing: 4 }}>
            [ TALKING SAVED LIVES ]
          </div>
        </div>
        <PixelBurst x={124} y={370} f0={OU.mf0 + 30} color={VOLT} n={12} />
        <PixelBurst x={476} y={300} f0={OU.mf0 + 44} color={VOLT} n={10} />
      </div>
      {/* marquee tape (transcript-only) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: OU.marquee_tape.y, textAlign: "center" }}>
        <Tape f0={OU.mf0 + 20} color={VOLT} h={46} tilt={-1.2}>
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#101010", letterSpacing: 1 }}>{OU.marquee_tape.text}</span>
        </Tape>
      </div>
      {/* left halftone sliver beside the card */}
      <div style={{
        position: "absolute", left: OU.left_sliver.x, top: OU.left_sliver.y,
        width: OU.left_sliver.w, height: OU.left_sliver.h, overflow: "hidden", opacity: 0.5,
        backgroundImage: `radial-gradient(circle, ${VOLT} 1.3px, transparent 1.4px)`, backgroundSize: "13px 13px",
        maskImage: "linear-gradient(180deg, black 78%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(180deg, black 78%, transparent 100%)",
      }} />
      <PixelConfetti f0={OU.mf0 + 16} color={VOLT} n={16} y0={300} yMax={760} x0={40} xMax={680} />
      <LiveCard cfg={OU.live_card} m0={OU.mf0 + 8} m1={rev0} rowF0s={[]} ring={VOLT} tag="REPLAY FROM THE HOOK" />
      </AbsoluteFill>
      {/* loop reveal: SIBLING of the faded root (v50 structure) */}
      {rev > 0 && (
        <AbsoluteFill style={{ opacity: rev, pointerEvents: "none" }}>
          <Freeze frame={0}>
            <div style={{
              position: "absolute", inset: 0, overflow: "hidden",
              transform: `scale(${1.07 + (1 - 1.07) * rev})`, transformOrigin: "50% 40%",
            }}>
              <OffthreadVideo src={VIDEO} startFrom={0} playbackRate={1.0} />
            </div>
          </Freeze>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ---- master composition (B) ---- */
export const VoltReel51B: React.FC<{ target?: string }> = () => {
  return (
    <AbsoluteFill style={{ background: "#101010" }}>
      <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
      <ZoomThrough>
        <Sequence from={0} durationInFrames={1152}>
          <ARoll />
        </Sequence>
        <Hook />
        <Karaoke />
        <QuoteScene />
        <Listicle />
        <Outro />
      </ZoomThrough>
      <AbsoluteFill style={{
        pointerEvents: "none",
        background: "radial-gradient(ellipse 145% 125% at 50% 45%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.16) 100%)",
      }} />
    </AbsoluteFill>
  );
};
