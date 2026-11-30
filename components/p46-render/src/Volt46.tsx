// PHASE 46 - v46 VOLT BOTTOM-FILL: the two white-grid listicle scenes get a LIVE waist-up
// speaker cutout (BF2, rembg/isnet per-frame mattes + baked alpha_composite contact shadow)
// anchored bottom-right inside the safe column x14.5-85.5% / y62-89.5%, head never above y62%;
// "FROM THE EDIT DESK" moves from floating grey mono onto a volt chip beside the cutout;
// fill band y65-89.5% carries a fill element every frame and empty area <=10% (BF4).
// Base: v45 (r45) VoltReel45 platform-safe polish. Only master frames 451-651 and 979-1176
// change; every other frame is passthrough by construction (v44 splice method).
// L1 layout = DATA FILE (layouts/volt_layout.json -> volt_geometry.json; --target=ig|shorts|tiktok);
// L2 pace: ONE line <=6 words, active-word volt highlight, speaker audio never sped up.
// L3 zoom-through face-centered: crop anchored on measured face bbox, FULL head+shoulders.
// L4 volt-on-white contrast: highlight = BLACK text on volt tape (never volt glyphs on white).
// L5 pill cards NO-BLUR: footage stays SHARP, cards in wall space, never over face.
// ENGINE LOCK: Remotion 4.0.547 local; PIL/cv2 = mattes+crops+assert only, never a render engine.
import React from "react";
import {
  AbsoluteFill, Composition, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from "remotion";
import data from "./volt_words.json";
import geoData from "./volt_geometry.json";
import {
  W, H, FPS, VOLT, IG_RING, INK_D, GRAY_TXT, CARD_DARK,
  INTER, MONTSERRAT, ARCHIVO, PLAYFAIR, MONO, FONT_FACES,
  popScale, popOpacity, smootherstep, clamp, softShadow,
} from "./theme45";
import { PixelConfetti, Tape, HalftoneGrid, GridCanvas, Sparkle } from "./refvocab";

const VIDEO = staticFile("media/source_clean.mp4");
const AVATAR = staticFile("avatar.png");
const MASTER_FRAMES = 1372; // 45.73s @30fps
const F = (sec: number) => Math.round(sec * FPS);
const OFFSET = data.offset as number; // 2.2s cold-open shift
const KEYWORDS = new Set<string>(data.keywords as string[]);
const isKeyword = (w: string) => KEYWORDS.has(w.toLowerCase().replace(/[^a-z]/g, ""));

type Word = { word: string; start: number; end: number };
type Chunk = { words: Word[]; start: number; end: number; win?: number };
type Punch = { scale: number; anchor_y: number; cx: number; frames: number[] };
type Geo = typeof geoData.targets.ig;
type E4 = Omit<Geo["e4_listicle1"], "tape"> & { tape: { y: number; h: number } | null };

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

/* ---- L2: chunked ONE-LINE captions (<=6 words) with min-hold merge ---- */
const CAP_WINDOWS: Array<[number, number]> = [[2.2, 8.6], [21.7, 25.0], [39.2, 40.97]];
const CAP_WIN_KEYS = ["w1_caption", "w2_caption", "w3_tape"] as const;
const MIN_HOLD = 0.9;

const buildChunks = (): Chunk[] => {
  const all = data.words as Word[];
  const chunks: Chunk[] = [];
  CAP_WINDOWS.forEach(([wa, wb], winIdx) => {
    const ws = all.filter((w) => w.start >= wa - 0.01 && w.start < wb);
    const parts: Word[][] = [];
    let cur: Word[] = [];
    for (const w of ws) {
      if (cur.length) {
        const p = cur[cur.length - 1];
        if (w.start - p.end > 0.55 || cur.length >= 6 || /[.!?…]["”']?$/.test(p.word)) {
          parts.push(cur); cur = [];
        }
      }
      cur.push(w);
    }
    if (cur.length) parts.push(cur);
    const merged: Chunk[] = [];
    for (const c of parts) {
      const start = c[0].start, end = c[c.length - 1].end;
      const last = merged[merged.length - 1];
      if (last && start < Math.max(last.end, last.start + MIN_HOLD)) {
        last.words.push(...c);
        last.end = Math.max(last.end, end);
      } else merged.push({ words: [...c], start, end });
    }
    for (const c of merged) chunks.push({ ...c, win: winIdx });
  });
  return chunks;
};
const CHUNKS = buildChunks();

/* ---- L2 karaoke: one line, active-word volt, state change <=4f, band placement ---- */
const Karaoke: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  let active: Chunk | null = null;
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i];
    const next = CHUNKS[i + 1];
    const wb = CAP_WINDOWS.find(([wa, wbb]) => c.start >= wa && c.start < wbb)?.[1] ?? 45.73;
    const showEnd = Math.min(Math.max(c.end, c.start + MIN_HOLD), next ? next.start : wb);
    if (t >= c.start && t < showEnd) { active = c; break; }
  }
  if (!active) return null;
  const text = active.words.map((w) => w.word).join(" ");
  const fsFit = Math.floor(464 / (0.56 * Math.max(8, text.length)));
  const capBot = geo.caption.band[1];
  const chinOut = geo.punch[CAP_WIN_KEYS[active.win ?? 0]].chin_out;
  // box height grows with fs; pick the largest fs (<=30) that keeps box inside band AND below chin
  let fs = 30;
  for (; fs >= 24; fs--) {
    const boxH = fs * 1.24 + 26;
    if (chinOut + 16 + boxH <= capBot - 2 && fsFit >= fs) break;
  }
  if (fs < 24) fs = 24;
  const boxH = fs * 1.24 + 26;
  const boxTop = Math.max(chinOut + 16, capBot - 4 - boxH);
  const born = popOpacity(f, F(active.start), 3); // state change <=4f
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: boxTop, textAlign: "center",
      opacity: born, pointerEvents: "none",
    }}>
      <div style={{
        display: "inline-flex", flexWrap: "nowrap", alignItems: "baseline", gap: 7,
        maxWidth: geo.caption.max_w + 44, padding: "13px 22px",
        background: "rgba(8,8,8,0.55)", borderRadius: 16, backdropFilter: "blur(6px)",
        boxShadow: softShadow(30, 10, 0.45), whiteSpace: "nowrap",
      }}>
        {active.words.map((w, i) => {
          const act = t >= w.start - 0.02 && t <= w.end + 0.12;
          const kw = isKeyword(w.word);
          return (
            <span key={i} style={{
              fontFamily: kw ? PLAYFAIR : INTER,
              fontStyle: kw ? "italic" : "normal",
              fontWeight: 800, fontSize: kw ? fs + 4 : fs,
              color: act ? "#101010" : "#FFFFFF",
              opacity: act ? 1 : 0.78,
              background: act ? VOLT : "transparent",
              borderRadius: 8, padding: "0 8px", lineHeight: 1.24,
            }}>{w.word}</span>
          );
        })}
      </div>
    </div>
  );
};

/* ---- A-roll footage with L1 punch reframe (chin clears caption band) ---- */
const ARollFootage: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  const m = f + 66;
  const t = m / 30;
  let pz: Punch | null = null;
  for (const k of ["w1_caption", "w2_caption", "w3_tape"] as const) {
    const p = geo.punch[k];
    if (m >= p.frames[0] && m < p.frames[1]) { pz = p as Punch; break; }
  }
  let scale = pz ? pz.scale : 1.0;
  // w2 settle: ease the pull right after the caption window ends (750-756), before pills pop
  if (m >= 750 && m < 756) {
    const k = smootherstep((m - 750) / 6);
    scale = 1.16 + (1.0 - 1.16) * k;
  }
  const breathe = 1.0 + 0.045 * (0.5 - 0.5 * Math.cos(clamp(t / 11, 0, 1) * Math.PI * 2));
  const A = scale * breathe;
  const anchorY = pz ? pz.anchor_y : H / 2;
  // bottom edge pinned exactly (no letterbox): dyCss = [H - O - A*(H-O)]/A
  const dyCss = pz ? (H - pz.anchor_y - A * (H - pz.anchor_y)) / A : 0;
  const dxCss = pz ? (W / 2 - pz.cx) : 0;
  const drift = pz ? 0 : Math.sin(t * 0.9) * 6;
  return (
    <AbsoluteFill style={{ background: "#101010", justifyContent: "center", alignItems: "center" }}>
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden",
        transform: `scale(${A}) translate(${dxCss}px, ${dyCss}px)`,
        transformOrigin: `50% ${anchorY}px 0`,
      }}>
        <div style={{ transform: `translate(${drift}px, 0)` }}>
          <OffthreadVideo src={VIDEO} startFrom={0} playbackRate={1.0}
            style={{ filter: "saturate(1.04) contrast(1.02)" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- E1 cold-open: hook LOCKED to platform band (never y<14% IG), face-safe upper zone ---- */
const ColdOpen: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  if (f > 65) return null;
  const inn = popScale(f, 6, 14);
  const o = popOpacity(f, 6, 6);
  const outT = smootherstep((f - 58) / 7);
  const z = 1.02 + 0.05 * (f / 66);
  const cy = geo.hook.confetti_y, cx = geo.hook.confetti_x;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", transform: `scale(${z})` }}>
        <OffthreadVideo src={VIDEO} startFrom={F(1.28)} playbackRate={1.0} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0) 34%)" }} />
      <PixelConfetti f0={14} color={VOLT} n={9} y0={cy[0]} yMax={cy[0] + (cy[1] - cy[0]) / 2} x0={cx[0]} xMax={cx[1]} burst />
      <PixelConfetti f0={16} color={VOLT} n={9} y0={cy[0] + (cy[1] - cy[0]) / 2} yMax={cy[1]} x0={cx[0]} xMax={cx[1]} burst />
      <div style={{
        position: "absolute", left: 0, right: 0, top: geo.hook.top, textAlign: "center",
        opacity: o * (1 - outT), transform: `scale(${inn})`, transformOrigin: "center top",
        maxWidth: geo.hook.max_w, margin: "0 auto",
      }}>
        <div style={{
          fontFamily: MONO, fontSize: geo.hook.eyebrow_fs, color: "#FFFFFF", letterSpacing: 6, marginBottom: 6,
          textShadow: "0 3px 14px rgba(0,0,0,0.8)", opacity: 0.92,
        }}>HIS INSTAGRAM STORY</div>
        <div style={{ transform: "rotate(-2deg)", lineHeight: 1.0 }}>
          <span style={{
            fontFamily: ARCHIVO, fontSize: geo.hook.lockup_fs, color: "#FFFFFF", letterSpacing: -0.5,
            textShadow: "0 6px 30px rgba(0,0,0,0.75), 0 2px 8px rgba(0,0,0,0.8)",
          }}>FELT </span>
          <span style={{ position: "relative", display: "inline-block" }}>
            <span style={{
              position: "absolute", left: -8, right: -8, top: "14%", height: "72%",
              background: VOLT, opacity: 0.9, borderRadius: 5,
              transform: `scaleX(${smootherstep((f - 18) / 10)})`, transformOrigin: "left center",
            }} />
            <span style={{
              position: "relative", fontFamily: ARCHIVO, fontSize: geo.hook.lockup_fs,
              color: f >= 26 ? "#101010" : "#FFFFFF",
              letterSpacing: -0.5, textShadow: f >= 26 ? "none" : "0 6px 30px rgba(0,0,0,0.75)",
            }}>STUCK.</span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- E2 IG profile card: recentred inside the safe column; blurred footage + focus pull ---- */
const ProfileCard: React.FC<{ geo: Geo }> = ({ geo }) => {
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
        position: "absolute", left: 110, top: 320, width: 500,
        opacity: (1 - outT) * popOpacity(f, 262, 6),
        transform: `translateY(${(1 - s) * 46}px) scale(${s})`,
      }}>
        <div style={{
          background: CARD_DARK, borderRadius: 30, padding: "28px 30px 24px", textAlign: "center",
          boxShadow: softShadow(50, 20, 0.6), border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div style={{
            width: 122, height: 122, borderRadius: "50%", margin: "0 auto 6px",
            padding: 5, background: IG_RING, boxShadow: "0 0 26px rgba(216,243,74,0.28)",
          }}>
            <div style={{ width: 112, height: 112, borderRadius: "50%", overflow: "hidden", background: "#1A1A1A" }}>
              <Img src={AVATAR} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 12%" }} />
            </div>
          </div>
          <div style={{
            fontFamily: MONTSERRAT, fontWeight: 700, fontSize: 13, color: VOLT,
            letterSpacing: 3.5, marginTop: 10,
          }}>AUSTRALIAN CREATOR · FREELANCER</div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.10)", margin: "14px 24px" }} />
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 19, color: "#FFFFFF", lineHeight: 1.42, padding: "0 6px" }}>
            <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", color: VOLT }}>&ldquo;</span>
            I want an audience that actually makes sense.
            <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", color: VOLT }}>&rdquo;</span>
          </div>
          <div style={{
            marginTop: 14, fontFamily: MONO, fontSize: 12, color: "rgba(255,255,255,0.55)",
            letterSpacing: 2,
          }}>FROM HIS OWN WORDS</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---- L3 zoom-through: face-anchored crop, FULL head+shoulders, card >=55%W, all inside safe column ---- */
const ShrinkThrough: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  if (f < 390 || f > 450) return null;
  const e3 = geo.e3;
  const p = smootherstep((f - 392) / 46);
  const wCard = W + (e3.card.w - W) * p;
  const hCard = H + (e3.card.h - H) * p;
  const xCard = (W - wCard) / 2;
  const yCard = e3.card.y * p;
  const cropW = W + (e3.crop.w - W) * p;
  const cropH = H + (e3.crop.h - H) * p;
  const cropX = e3.crop.x * p;
  const cropY = e3.crop.y * p;
  const sVis = hCard / cropH;
  const tapeIn = smootherstep((f - 424) / 12);
  return (
    <AbsoluteFill>
      <div style={{ opacity: p }}><GridCanvas /></div>
      <div style={{
        position: "absolute", left: xCard, top: yCard, width: wCard, height: hCard,
        borderRadius: 26 * p, overflow: "hidden",
        boxShadow: `0 ${24 * p}px ${60 * p}px rgba(0,0,0,${0.5 * p})`,
      }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <Sequence from={390} durationInFrames={61}>
            <div style={{
              position: "absolute", left: -cropX * sVis, top: -cropY * sVis,
              width: W * sVis, height: H * sVis,
            }}>
              <OffthreadVideo src={VIDEO} startFrom={F(10.8)} playbackRate={1.0}
                style={{ width: W * sVis, height: H * sVis, filter: "saturate(1.04)" }} />
            </div>
          </Sequence>
        </div>
      </div>
      {tapeIn > 0 && (
        <div style={{
          position: "absolute", left: 0, right: 0, top: e3.tape.y, textAlign: "center", opacity: tapeIn,
        }}>
          <Tape f0={424} color={VOLT} h={44} tilt={-2}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 38, color: "#101010" }}>SINCE I STARTED&hellip;</span>
          </Tape>
        </div>
      )}
      <Sparkle f0={430} x={96} y={e3.tape.y + 56} size={26} color={INK_D} />
      <Sparkle f0={438} x={598} y={e3.tape.y - 14} size={22} color={VOLT} />
    </AbsoluteFill>
  );
};

/* ---- L4 listicle: volt-on-white = BLACK on volt tape; centered block; BF bottom-fill ---- */
const voltTape = (t: string) => (
  <span style={{
    background: VOLT, color: "#101010", fontFamily: ARCHIVO,
    padding: "1px 10px", borderRadius: 7, whiteSpace: "nowrap",
    boxShadow: "0 2px 10px rgba(21,21,21,0.18)",
  }}>{t}</span>
);
const inkWord = (t: string) => <span style={{ color: INK_D }}>{t}</span>;
const serifWord = (t: string) => (
  <span style={{ fontFamily: PLAYFAIR, fontStyle: "italic", fontWeight: 600, color: INK_D }}>{t}</span>
);

/* ---- BF2: LIVE waist-up speaker cutout - per-frame isnet mattes (never a still),
 * contact shadow baked via PIL alpha_composite; spring_pop entrance + 1.0->1.02 breathing;
 * anchored bottom-right of the safe column, transformOrigin bottom-right so breathing
 * grows up/left and the head never crosses the y62% line (zone-clamped in geometry) ---- */
const LiveCutout: React.FC<{ e4: E4 }> = ({ e4 }) => {
  const f = useCurrentFrame();
  const c = e4.cutout;
  const m0 = c.master_range[0]; const m1 = c.master_range[1];
  if (f < m0 || f > m1) return null;
  const t = clamp((f - m0) / 16, 0, 1);
  const spring = 0.88 + 0.12 * smootherstep(t) + Math.sin(t * Math.PI) * 0.032; // subtle pop, <=1.032
  const breathe = 1 + 0.01 * (1 - Math.cos((2 * Math.PI * (f - m0)) / (c.breath_period_s * FPS)));
  const op = popOpacity(f, m0, 4);
  return (
    <div style={{
      position: "absolute", left: c.x, top: c.y, width: c.w, height: c.h,
      transform: `scale(${spring * breathe})`, transformOrigin: "100% 100%",
      opacity: op, pointerEvents: "none",
    }}>
      <Img src={staticFile(`${c.png_dir}/f${String(f).padStart(4, "0")}.png`)}
        style={{ width: "100%", height: "100%", objectFit: "fill" }} />
    </div>
  );
};

const SparkleList: React.FC<{ f0: number; f1: number; heading: string; e4: E4;
  rows: Array<{ rich: React.ReactNode }>; tape?: { text: string; f0: number }; miniVideoStart: number }> =
({ f0, f1, heading, e4, rows, tape, miniVideoStart }) => {
  const f = useCurrentFrame();
  if (f < f0 || f > f1) return null;
  const outT = smootherstep((f - (f1 - 8)) / 8);
  const stagger = e4.rows.stagger_frames;
  return (
    <AbsoluteFill style={{ opacity: 1 - outT }}>
      <GridCanvas />
      {/* volt halftone strip behind the header (safe-column fill, never in keep-out) */}
      <div style={{
        position: "absolute", left: e4.strip.x, top: e4.strip.y, width: e4.strip.w, height: e4.strip.h,
        overflow: "hidden", opacity: 0.55,
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `radial-gradient(circle, ${VOLT} 1.3px, transparent 1.4px)`,
          backgroundSize: "15px 15px",
          maskImage: "linear-gradient(105deg, transparent 0%, black 55%, black 100%)",
          WebkitMaskImage: "linear-gradient(105deg, transparent 0%, black 55%, black 100%)",
        }} />
      </div>
      <div style={{ position: "absolute", left: 56, top: e4.header_top, display: "flex", alignItems: "center", gap: 18 }}>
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
      {/* rows: 0.8s stagger, vertically centered under the header inside the safe column */}
      <div style={{ position: "absolute", left: 60, top: e4.rows.top, width: 604 }}>
        {rows.map((r, i) => {
          const rf0 = f0 + 16 + i * stagger;
          const s = popScale(f, rf0, 10);
          const o = popOpacity(f, rf0, 4);
          return (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 30,
              transform: `translateX(${(1 - s) * -56}px) scale(${s})`, opacity: o, transformOrigin: "left center",
            }}>
              <div style={{ width: 34, flexShrink: 0, position: "relative", height: 46 }}>
                <Sparkle f0={rf0} x={2} y={8} size={30} color={INK_D} />
              </div>
              <div style={{
                fontFamily: INTER, fontWeight: 800, fontSize: e4.rows.fs, color: GRAY_TXT,
                lineHeight: 1.26, flex: 1, paddingTop: 4,
              }}>{r.rich}</div>
            </div>
          );
        })}
      </div>
      {tape && (
        <div style={{ position: "absolute", left: 0, right: 0, top: e4.tape!.y, textAlign: "center" }}>
          <Tape f0={tape.f0} color={VOLT} h={44} tilt={-1.6}>
            <span style={{ fontFamily: ARCHIVO, fontSize: 34, color: "#101010" }}>{tape.text}</span>
          </Tape>
        </div>
      )}
      {/* fill below: SHARP footage mini-card (full head+shoulders, face-anchored crop) + volt halftone panel */}
      <div style={{
        position: "absolute", left: e4.mini_card.x, top: e4.mini_card.y,
        width: e4.mini_card.w, height: e4.mini_card.h, borderRadius: 14, overflow: "hidden",
        boxShadow: softShadow(30, 12, 0.35), background: "#101010",
      }}>
        <Sequence from={f0} durationInFrames={f1 - f0 + 1}>
          <div style={{
            position: "absolute", left: -e4.mini_card.crop.x * e4.mini_card.scale,
            top: -e4.mini_card.crop.y * e4.mini_card.scale,
            width: W * e4.mini_card.scale, height: H * e4.mini_card.scale,
          }}>
            <OffthreadVideo src={VIDEO} startFrom={miniVideoStart} playbackRate={1.0}
              style={{ width: W * e4.mini_card.scale, height: H * e4.mini_card.scale, filter: "saturate(1.04)" }} />
          </div>
        </Sequence>
      </div>
      {/* v46 halftone panel (closes rows->fill gap + right gutter) and left gutter sliver */}
      <div style={{
        position: "absolute", left: e4.fill_panel.x, top: e4.fill_panel.y,
        width: e4.fill_panel.w, height: e4.fill_panel.h, borderRadius: 14, overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.6,
          backgroundImage: `radial-gradient(circle, ${VOLT} 1.5px, transparent 1.6px)`,
          backgroundSize: "17px 17px",
        }} />
      </div>
      <div style={{
        position: "absolute", left: e4.left_sliver.x, top: e4.left_sliver.y,
        width: e4.left_sliver.w, height: e4.left_sliver.h, borderRadius: 10, overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.4,
          backgroundImage: `radial-gradient(circle, ${VOLT} 1.4px, transparent 1.5px)`,
          backgroundSize: "17px 17px",
        }} />
      </div>
      {/* BF2 live speaker cutout, bottom-right, + label moved OFF the empty panel onto a volt chip */}
      <LiveCutout e4={e4} />
      {(() => {
        const lt = e4.label_tape;
        const rf0 = f0 + 10;
        const s = popScale(f, rf0, 12);
        const o = popOpacity(f, rf0, 4);
        return (
          <div style={{
            position: "absolute", left: lt.x, top: lt.y, opacity: o,
            transform: `scale(${s})`, transformOrigin: "left center",
          }}>
            <div style={{
              background: VOLT, color: "#101010", fontFamily: ARCHIVO, fontSize: 15,
              letterSpacing: 1.5, padding: "8px 13px", borderRadius: 8, whiteSpace: "nowrap",
              boxShadow: "0 2px 10px rgba(21,21,21,0.16)", transform: "rotate(-1.4deg)",
            }}>{lt.text}</div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

/* ---- L5 floating pill cards: SHARP footage (no backdrop blur), diagonal wall stack, never over face ---- */
const FloatCards: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  if (f < 750 || f > 978) return null;
  const quotes = geo.e5.quotes;
  const outT = smootherstep((f - 970) / 8);
  return (
    <AbsoluteFill style={{ opacity: 1 - outT }}>
      {geo.e5.pills.map((c, i) => {
        const rf0 = 772 + i * 34;
        const s = popScale(f, rf0, 10);
        const o = popOpacity(f, rf0, 5);
        const drift = Math.sin(f * 0.045 + i * 2.1) * 6;
        const tilt = [-2.2, 1.6, -1.4][i];
        return (
          <div key={i} style={{
            position: "absolute", left: c.x, top: c.y, width: c.w,
            transform: `translateY(${drift}px) rotate(${tilt}deg) scale(${s})`,
            opacity: o,
          }}>
            <div style={{
              background: CARD_DARK, borderRadius: 20, padding: "12px 14px", minHeight: c.h,
              boxShadow: softShadow(34, 14, 0.4), display: "flex", alignItems: "center", gap: 10,
            }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", padding: 3, background: IG_RING, flexShrink: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", overflow: "hidden", background: "#1A1A1A" }}>
                  <Img src={AVATAR} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 12%" }} />
                </div>
              </div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 17, color: "#FFFFFF", lineHeight: 1.3 }}>
                {quotes[i].map((line, j) => (
                  <div key={j}>{j === 1 && i === 2
                    ? <><span>Not a </span><span style={{ color: VOLT, fontFamily: ARCHIVO }}>VANITY</span><span> number</span></>
                    : j === 1 && i === 1
                      ? <><span>Creator </span><span style={{ color: VOLT }}>&amp;</span><span> freelancer</span></>
                      : line}</div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---- w3: keyword tape BELOW CHIN (V5-TAPE allowed zone) once the one-line caption hands over ---- */
const TapeScene: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  if (f < 1176 || f >= 1310) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: geo.w3_tape.y, textAlign: "center" }}>
      <Tape f0={geo.w3_tape.f0} color={VOLT} h={46} tilt={-1.8}>
        <span style={{ fontFamily: ARCHIVO, fontSize: 34, color: "#101010" }}>{geo.w3_tape.text}</span>
      </Tape>
    </div>
  );
};

/* ---- outro: volt tape chip on white (L4), confetti inside safe column ---- */
const OutroVolt: React.FC<{ geo: Geo }> = ({ geo }) => {
  const f = useCurrentFrame();
  if (f < 1310) return null;
  const inn = popScale(f, 1314, 14);
  const o = popOpacity(f, 1314, 6);
  const strike = smootherstep((f - 1328) / 9);
  const grow = popScale(f, 1338, 14);
  const growO = popOpacity(f, 1338, 6);
  const cy = geo.outro.confetti_y, cx = geo.outro.confetti_x;
  return (
    <AbsoluteFill>
      <GridCanvas />
      <PixelConfetti f0={1318} color={VOLT} n={14} y0={cy[0]} yMax={cy[1]} x0={cx[0]} xMax={cx[1]} />
      <div style={{
        position: "absolute", left: 0, right: 0, top: geo.outro.text_top, textAlign: "center",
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
          marginTop: 20, opacity: growO, transform: `scale(${grow})`, letterSpacing: -1, lineHeight: 1.15,
        }}>
          <span style={{
            fontFamily: ARCHIVO, fontSize: 96, color: "#101010", background: VOLT,
            padding: "0 18px", borderRadius: 10, display: "inline-block",
            boxShadow: "0 3px 14px rgba(21,21,21,0.18)",
          }}>GROWING</span><span style={{ fontFamily: ARCHIVO, fontSize: 96, color: INK_D }}>.</span>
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
export const VoltReel46: React.FC<{ target?: string }> = ({ target = "ig" }) => {
  const f = useCurrentFrame();
  const geo = (geoData.targets as Record<string, Geo>)[target] ?? geoData.targets.ig;
  return (
    <AbsoluteFill style={{ background: "#101010" }}>
      <style dangerouslySetInnerHTML={{ __html: FONT_FACES }} />
      {/* A-roll footage runs continuously 66-1310 (local timeline = source timeline) */}
      <Sequence from={66} durationInFrames={1244}>
        <ARollFootage geo={geo} />
      </Sequence>
      {f < 66 && <ColdOpen geo={geo} />}
      {f >= 258 && f <= 390 && <ProfileCard geo={geo} />}
      {f >= 390 && f <= 450 && <ShrinkThrough geo={geo} />}
      {f > 450 && f <= 651 && (
        <SparkleList f0={450} f1={651} heading="WHAT CHANGED" e4={geo.e4_listicle1} miniVideoStart={F(12.9)}
          rows={[
            { rich: <>Then I found {voltTape("VIRALIZED")}</> },
            { rich: <>More than {voltTape("TRIPLED")} my followers</> },
            { rich: <>The {serifWord("right")} {inkWord("type")} of accounts</> },
          ]}
          tape={{ text: "RIGHT ACCOUNTS", f0: 560 }} />
      )}
      {f >= 750 && f <= 978 && <FloatCards geo={geo} />}
      {f > 978 && f <= 1176 && (
        <SparkleList f0={978} f1={1176} heading="WHO IT'S FOR" e4={geo.e4_listicle2} miniVideoStart={F(30.5)}
          rows={[
            { rich: <>An audience that {voltTape("MAKES SENSE")}</> },
            { rich: <>Aussie {inkWord("creators")}</> },
            { rich: <>{serifWord("Freelancers")} &amp; small businesses</> },
          ]} />
      )}
      {f > 1176 && f < 1310 && <TapeScene geo={geo} />}
      {f >= 1310 && <OutroVolt geo={geo} />}
      <Karaoke geo={geo} />
      <Grade />
    </AbsoluteFill>
  );
};

export const RemotionRoot45: React.FC = () => (
  <Composition
    id="VoltReel46"
    component={VoltReel46 as React.FC<Record<string, unknown>>}
    durationInFrames={MASTER_FRAMES}
    fps={FPS}
    width={W}
    height={H}
    defaultProps={{ target: "ig" }}
  />
);
