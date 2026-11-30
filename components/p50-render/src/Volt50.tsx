// PHASE 50 - EDIT#3: OUTDOOR WALKING TALKING-HEAD (v47-volt-facecard adapted).
// Style answers logged in music_manifest.json: intent = IG/FB; style = v47-volt-facecard
// ADAPTED for bright outdoor bg: dark semi-transparent plates + WHITE text on live footage
// (volt glyphs NEVER on sky - volt accents live inside dark plates or on the off-white grid
// canvas, black-on-volt). Dynamic face keep-out wins everywhere (measured: head-top min
// y19.5% -> live hook plate y14-18.2%; chin max y63.2% -> live captions y65.2-77.2%).
// Scene graph (1332f = 44.4s @30fps, speech 0.1-37.6s maps 1:1 until f1128):
//   S1 hook f0-90 (dark plate top, verbatim "BATTLES NOBODY KNOWS ABOUT", HIT on f0 beat)
//   S2 karaoke A-roll f90-450 (chunks <=6 words, min hold 0.9s, active word black-on-volt)
//      + power-line interrupt f210-276 (push to 1.07 + plate pulse, face-anchored)
//   S3 canvas listicle f450-660 (grid, tape "YOU GOT THIS GUYS", rows synced to word times
//      501/531/601, stagger rule >=0.8s kept; ONE face element = live rounded card 380x308
//      r24 +2deg in zone x[104,616] y[794,1146] = y62-89.5% band; nametag ON corner; F3
//      nod 1.0->1.03 + 10px lean + sparkle trail per row; card window = prepped walk 24.8s+)
//   S4 quote plate f660-777 ("TALKING SAVED LIVES." transcript-only, center, never on face)
//      then karaoke resumes
//   S5 karaoke to speech end f1128
//   S6 canvas outro f1128-1332 ("HAVE A GREAT DAY LADS" + loop reveal f1310-1332 back to
//      A-roll f0 state = seamless loop)
// ENGINE LOCK: Remotion 4.0.547 local ONLY; ffmpeg = mux/measure; audio = speech (wind-
// reduced, voice 0dB) + R1 bed (Life of Riley CC-BY, ducked -15.5dB) mixed post-render.
import React from "react";
import {
  AbsoluteFill, Composition, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import wordsData from "./volt_words50.json";
import geoData from "./volt_geometry50.json";
import musicData from "./music_manifest.json";
import {
  W, H, FPS, VOLT, INK_D, GRAY_TXT, CARD_DARK,
  INTER, MONTSERRAT, ARCHIVO, PLAYFAIR, MONO, FONT_FACES,
  popScale, popOpacity, smootherstep, clamp, softShadow,
} from "./theme45";
import { Tape, GridCanvas, PixelConfetti, Sparkle } from "./refvocab";

const VIDEO = staticFile("media/source_prepped.mp4");
const MASTER_FRAMES = 1332; // 44.4s @30fps
const F = (s: number) => Math.round(s * FPS);

type Word = { word: string; start: number; end: number };
type Chunk = { words: Word[]; start: number; end: number; mf0: number; mf1: number; visible: boolean };
type Geo = typeof geoData;
const WORDS = wordsData.words as Word[];
const CHUNKS = (wordsData.chunks as unknown as Chunk[]).filter((c) => c.visible);
const KEYWORDS = new Set<string>((wordsData.keywords as string[]).map((k) => k.toLowerCase().replace(/[^a-z]/g, "")));
const isKeyword = (w: string) => KEYWORDS.has(w.toLowerCase().replace(/[^a-z]/g, ""));
const SEC = wordsData.sections as { hook_end: number; canvas1: number[]; quote: number[]; outro_f: number; master_frames: number };
const BPM = (musicData as { bpm: number }).bpm;
const BEAT_F = 60 / BPM * FPS; // frames per beat (~17.4)

const voltWord = (t: string) => <span style={{ color: VOLT, fontFamily: ARCHIVO }}>{t}</span>;
const inkWord = (t: string) => <span style={{ color: INK_D }}>{t}</span>;
const serifWord = (t: string) => <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 600, color: INK_D }}>{t}</span>;

/* ---- A-roll: prepped outdoor footage 1:1 (f = source frame) with face-safe pushes ---- */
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

/* ---- S1 hook: dark plate ABOVE head (y186-232, head-top min 250px), verbatim fragment ---- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 90) return null;
  const inn = popScale(f, 4, 13);
  const o = popOpacity(f, 4, 6);
  const outT = f > 78 ? smootherstep((f - 78) / 10) : 0;
  const hp = (geoData.live as { hook_plate: { top: number; h: number; max_w: number } }).hook_plate;
  const hitBeat = clamp((f - 0) / BEAT_F, 0, 1); // HIT on first downbeat
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{
        position: "absolute", left: 0, right: 0, top: hp.top, display: "flex", justifyContent: "center",
        opacity: o * (1 - outT), transform: `scale(${inn * (1 + 0.03 * (1 - hitBeat))})`,
        transformOrigin: "center top",
      }}>
        <div style={{
          maxWidth: hp.max_w, padding: "8px 20px", borderRadius: 14,
          background: "rgba(8,8,8,0.62)", backdropFilter: "blur(6px)",
          boxShadow: softShadow(30, 12, 0.5), textAlign: "center", lineHeight: 1.0,
        }}>
          <div style={{
            fontFamily: MONO, fontSize: 12, color: "rgba(255,255,255,0.85)", letterSpacing: 5, marginBottom: 4,
          }}>GOOD MORNING</div>
          <div style={{ lineHeight: 1.0 }}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 27, color: "#FFFFFF", letterSpacing: 0.5 }}>BATTLES </span>
            <span style={{ position: "relative", display: "inline-block" }}>
              <span style={{
                position: "absolute", left: -4, right: -4, top: "8%", height: "84%",
                background: VOLT, borderRadius: 5, opacity: 0.92,
                transform: `scaleX(${smootherstep((f - 14) / 10)})`, transformOrigin: "left center",
              }} />
              <span style={{
                position: "relative", fontFamily: ARCHIVO, fontSize: 27, letterSpacing: 0.5,
                color: f >= 22 ? "#101010" : "#FFFFFF",
              }}>NOBODY KNOWS</span>
            </span>
            <span style={{ fontFamily: ARCHIVO, fontSize: 27, color: "#FFFFFF", letterSpacing: 0.5 }}> ABOUT</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- L2 karaoke on dark plates (white text; active word black-on-volt) ---- */
const Karaoke: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const QP = (geoData.quote_plate as { mf0: number; mf1: number });
  if (f >= QP.mf0 && f < QP.mf1) return null; // quote scene owns the moment
  const OUTRO_F = SEC.outro_f;
  const capBand = (geoData.live as { caption_band: number[] }).caption_band;
  const chinOut = (geoData.live as { chin_out: number }).chin_out;
  const PI = geoData.power_interrupt as { frames: number[] };
  const EMPH = f >= PI.frames[0] && f < PI.frames[1]; // pattern-interrupt emphasis (inside the caption plate = face-safe)
  let active: Chunk | null = null;
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i];
    const next = CHUNKS[i + 1];
    const showEnd = Math.min(Math.max(c.mf1, c.mf0 + F(MIN_HOLD_HOLD)), next ? next.mf0 : OUTRO_F);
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
        background: "rgba(8,8,8,0.60)", borderRadius: 16, backdropFilter: "blur(6px)",
        boxShadow: softShadow(30, 10, 0.45), whiteSpace: "nowrap",
      }}>
        {active.words.map((w, i) => {
          const act = t >= w.start - 0.02 && t <= w.end + 0.12;
          const kw = isKeyword(w.word);
          const emph = EMPH && w.word.toLowerCase().startsWith("battl");
          return (
            <span key={i} style={{
              fontFamily: kw ? PLAYFAIR : INTER,
              fontStyle: kw ? "italic" : "normal",
              fontWeight: 800, fontSize: kw ? fsUse + 4 : fsUse,
              color: emph ? "#101010" : act ? "#101010" : "#FFFFFF",
              opacity: act ? 1 : 0.80,
              background: emph ? VOLT : act ? VOLT : "transparent",
              borderRadius: 8, padding: "0 8px", lineHeight: 1.24,
            }}>{w.word}</span>
          );
        })}
      </div>
    </div>
  );
};
const MIN_HOLD_HOLD = 0.9; // s (L2 min hold, layout truth)

/* ---- S4 quote SCENE (canvas, f663-777): transcript-only quote card center + the ONE
 * face element bottom-right (v47 system) - face-safe by construction on the grid canvas. ---- */
const QuoteScene: React.FC = () => {
  const f = useCurrentFrame();
  const QP = geoData.quote_plate as { y: number; h: number; mf0: number; mf1: number };
  const OC = (geoData.outro as { live_card: CardCfg });
  if (f < QP.mf0 || f > QP.mf1) return null;
  const inn = popScale(f, QP.mf0 + 2, 14);
  const o = popOpacity(f, QP.mf0 + 2, 6);
  const outT = smootherstep((f - (QP.mf1 - 10)) / 10);
  const sweep = smootherstep((f - (QP.mf0 + 26)) / 12);
  return (
    <AbsoluteFill style={{ opacity: (1 - outT) * Math.min(1, o * 1.4), pointerEvents: "none" }}>
      <GridCanvas />
      <div style={{
        position: "absolute", left: 70, right: 70, top: 350, opacity: o,
        transform: `scale(${inn})`, transformOrigin: "center",
      }}>
        <div style={{
          background: CARD_DARK, borderRadius: 24, padding: "34px 38px 30px", textAlign: "center",
          boxShadow: softShadow(50, 22, 0.55), border: "1px solid rgba(255,255,255,0.07)",
        }}>
          <div style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontSize: 60, color: VOLT, lineHeight: 0.8 }}>&ldquo;</div>
          <div style={{ fontFamily: ARCHIVO, fontSize: 44, color: "#FFFFFF", lineHeight: 1.14, marginTop: 2 }}>
            TALKING SAVED<br />LIVES.
          </div>
          <div style={{ margin: "16px auto 0", width: `${sweep * 62}%`, height: 7, background: VOLT, borderRadius: 4 }} />
          <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 13, color: "rgba(255,255,255,0.6)", letterSpacing: 3 }}>
            FROM THIS MORNING&rsquo;S WALK
          </div>
        </div>
      </div>
      <Sparkle f0={QP.mf0 + 20} x={96} y={330} size={24} color={INK_D} />
      <LiveCard cfg={OC.live_card} m0={QP.mf0 + 6} m1={QP.mf1} rowF0s={[]} />
    </AbsoluteFill>
  );
};

/* ---- F3 sparkle trail (ported from v47, volt/ink alternating) ---- */
const SparkleTrail: React.FC<{ f0: number; from: [number, number]; to: [number, number] }> = ({ f0, from, to }) => {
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
        const color = i % 2 ? INK_D : VOLT;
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

/* ---- F1/F2/F3/F4: THE ONE face element = LIVE ROUNDED CARD (v47 system, outdoor footage
 * inside keeps its own sky/trees bg = window, not sticker). Zone x[104,616] y[794,1146]
 * (y62-89.5%), +2deg tilt origin bottom-right so the ring never dips past y>=1145. ---- */
type CardCfg = { x: number; y: number; w: number; h: number; radius: number; tilt_deg: number;
  host_src_frame: number; crop: { x: number; y: number; scale_in: number };
  nod?: { scale: number; dur_f: number; lean_px: number }; breath?: { scale: number; period_s: number } };
const LiveCard: React.FC<{ cfg: CardCfg; m0: number; m1: number; rowF0s: number[]; nametag?: boolean }> =
({ cfg, m0, m1, rowF0s, nametag = true }) => {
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
        boxShadow: `${softShadow(34, 14, 0.4)}, 0 0 0 2px rgba(216,243,74,0.95)`,
      }}>
        <div style={{
          position: "absolute", left: -cfg.crop.x * cfg.crop.scale_in, top: -cfg.crop.y * cfg.crop.scale_in,
          width: W * cfg.crop.scale_in, height: H * cfg.crop.scale_in,
        }}>
          <Sequence from={m0} durationInFrames={m1 - m0 + 1}>
            <OffthreadVideo src={VIDEO} startFrom={cfg.host_src_frame} playbackRate={1.0}
              style={{ width: W * cfg.crop.scale_in, height: H * cfg.crop.scale_in, filter: "saturate(1.04)" }} />
          </Sequence>
        </div>
        <div style={{
          position: "absolute", inset: 0, borderRadius: cfg.radius,
          boxShadow: "inset 0 0 0 1px rgba(16,16,16,0.18)", pointerEvents: "none",
        }} />
      </div>
      {nametag && (
        <div style={{ position: "absolute", left: 12, top: -16 }}>
          <div style={{
            background: VOLT, color: "#101010", fontFamily: ARCHIVO, fontSize: 14,
            letterSpacing: 1.4, padding: "7px 12px", borderRadius: 8, whiteSpace: "nowrap",
            boxShadow: "0 2px 10px rgba(21,21,21,0.16)", transform: "rotate(-1.4deg)",
          }}>FROM THE EDIT DESK</div>
        </div>
      )}
    </div>
  );
};

/* ---- S3 canvas listicle: rows pop on the exact words, card presents ---- */
const Listicle: React.FC = () => {
  const f = useCurrentFrame();
  const C1 = geoData.canvas1 as { tape: { y: number; text: string }; rows_top: number; row_gap: number;
    row_fs: number; row_f0s: number[]; stagger_frames: number; live_card: CardCfg; trails_from: number[]; trail_to: number[][] };
  const f0 = SEC.canvas1[0]; const f1 = SEC.canvas1[1];
  if (f < f0 || f > f1) return null;
  const outT = smootherstep((f - (f1 - 10)) / 10);
  const rows = [
    <>NEVER GIVE {voltWord("UP")}</>,
    <>IF I CAN DO {serifWord("it")}</>,
    <>YOU CAN {inkWord("DO IT")}</>,
  ];
  return (
    <AbsoluteFill style={{ opacity: 1 - outT }}>
      <GridCanvas />
      {/* volt halftone strip behind the tape row (graphics zone, never keep-out) */}
      <div style={{
        position: "absolute", left: 43, top: 186, width: 634, height: 100, overflow: "hidden", opacity: 0.5,
        backgroundImage: `radial-gradient(circle, ${VOLT} 1.3px, transparent 1.4px)`, backgroundSize: "15px 15px",
        maskImage: "linear-gradient(105deg, transparent 0%, black 55%, black 100%)",
        WebkitMaskImage: "linear-gradient(105deg, transparent 0%, black 55%, black 100%)",
      }} />
      <div style={{ position: "absolute", left: 56, top: 200 }}>
        <span style={{ fontFamily: ARCHIVO, fontSize: 44, color: INK_D, letterSpacing: 0.5 }}>KEEP </span>
        <span style={{
          fontFamily: ARCHIVO, fontSize: 44, color: "#101010", background: VOLT,
          padding: "1px 12px", borderRadius: 9, display: "inline-block",
          boxShadow: "0 2px 10px rgba(21,21,21,0.18)",
        }}>GOING</span>
      </div>
      {/* rows: pops locked to word frames 501/531/601 (>=0.8s apart = stagger rule kept) */}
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
              <div style={{ width: 34, flexShrink: 0, position: "relative", height: 46 }}>
                <Sparkle f0={rf0} x={2} y={8} size={30} color={INK_D} />
              </div>
              <div style={{
                fontFamily: INTER, fontWeight: 800, fontSize: C1.row_fs, color: GRAY_TXT,
                lineHeight: 1.26, flex: 1, paddingTop: 4,
              }}>{r}</div>
            </div>
          );
        })}
      </div>
      {/* tape below rows, above card zone */}
      <div style={{ position: "absolute", left: 0, right: 0, top: C1.tape.y, textAlign: "center" }}>
        <Tape f0={f0 + 12} color={VOLT} h={44} tilt={-1.6}>
          <span style={{ fontFamily: ARCHIVO, fontSize: 33, color: "#101010" }}>{C1.tape.text}</span>
        </Tape>
      </div>
      {/* F3 trails from the card's name-tag corner to each measured row dot */}
      {C1.trail_to.map((to, i) => (
        <SparkleTrail key={i} f0={C1.row_f0s[i]} from={C1.trails_from as [number, number]} to={to as [number, number]} />
      ))}
      <LiveCard cfg={C1.live_card} m0={f0 + 6} m1={f1} rowF0s={C1.row_f0s} />
    </AbsoluteFill>
  );
};

/* ---- S6 outro canvas + seamless loop reveal ---- */
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const OU = geoData.outro as { text_top: number; mf0: number; loop_reveal: number[]; live_card: CardCfg };
  if (f < OU.mf0) return null;
  const inn = popScale(f, OU.mf0 + 12, 14);
  const o = popOpacity(f, OU.mf0 + 12, 6);
  const strike = smootherstep((f - (OU.mf0 + 26)) / 9);
  const rev0 = OU.loop_reveal[0], rev1 = OU.loop_reveal[1];
  const rev = f >= rev0 ? smootherstep((f - rev0) / (rev1 - rev0)) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - rev }}>
        <GridCanvas />
        <PixelConfetti f0={OU.mf0 + 16} color={VOLT} n={12} y0={250} yMax={780} x0={40} xMax={680} />
        <div style={{
          position: "absolute", left: 0, right: 0, top: OU.text_top, textAlign: "center",
          opacity: o * (1 - rev), transform: `scale(${inn})`,
        }}>
          <div style={{ fontFamily: MONO, fontSize: 15, color: "#6B6860", letterSpacing: 5, marginBottom: 18 }}>
            YOU GOT THIS
          </div>
          <div style={{ lineHeight: 1.12 }}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 64, color: INK_D }}>HAVE A </span>
            <span style={{
              fontFamily: ARCHIVO, fontSize: 64, color: "#101010", background: VOLT,
              padding: "2px 14px", borderRadius: 10, display: "inline-block",
              boxShadow: "0 3px 14px rgba(21,21,21,0.18)",
            }}>GREAT DAY</span>
          </div>
          <div style={{ marginTop: 12, position: "relative", display: "inline-block" }}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 58, color: GRAY_TXT, textDecoration: "line-through", textDecorationColor: VOLT, textDecorationThickness: 6 }}>
              SILENT BATTLES
            </span>
            <span style={{ position: "absolute", left: "6%", top: "46%", width: `${strike * 88}%`, height: 7, background: VOLT, borderRadius: 4 }} />
          </div>
          <div style={{ marginTop: 30, fontFamily: MONO, fontSize: 14, color: "#6B6860", letterSpacing: 4 }}>
            TALKING SAVED LIVES - REPLAY FROM THE HOOK
          </div>
        </div>
        <Sparkle f0={OU.mf0 + 30} x={110} y={360} size={28} color={VOLT} />
        <Sparkle f0={OU.mf0 + 44} x={600} y={700} size={24} color={INK_D} />
        <LiveCard cfg={OU.live_card} m0={OU.mf0 + 8} m1={rev0} rowF0s={[]} />
      </AbsoluteFill>
      {/* loop reveal: zoom the A-roll f0 state back in (end frame == start frame) */}
      {rev > 0 && (
        <AbsoluteFill style={{ opacity: rev }}>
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

/* ---- master composition ---- */
export const VoltReel50: React.FC<{ target?: string }> = () => {
  return (
    <AbsoluteFill style={{ background: "#101010" }}>
      <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
      {/* A-roll runs f0-1152 (source 0-38.37s); canvas scenes composite on top */}
      <Sequence from={0} durationInFrames={1152}>
        <ARoll />
      </Sequence>
      <Hook />
      <Karaoke />
      <QuoteScene />
      <Listicle />
      <Outro />
      {/* grade: mild warmth guard for outdoor daylight (no volt over sky) */}
      <AbsoluteFill style={{
        pointerEvents: "none",
        background: "radial-gradient(ellipse 145% 125% at 50% 45%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.16) 100%)",
      }} />
    </AbsoluteFill>
  );
};
