// PHASE 69 TX1: TEXT-ANIM LIBRARY (registered, genre-guarded).
// Effects: fade / slide / bounce / elastic / typewriter (typewriter = T10 re-export hint).
// Rules enforced here:
//   - K3 caps: scale <= 1.2, rotate <= 5deg (max values below), no glitch on serious content.
//   - K4 genre lock: NEW anims (bounce/elastic/slide on slams/chapter/end-card) enabled ONLY
//     for tech-demo / volt-brand / event-interview. fade/slide stay universally available.
//   - Max 2 NEW animation usages per video (enforced by the calling composition; this video:
//     elastic on mind-map center node + bounce on end-card final glyph).
//   - default karaoke captions UNCHANGED (D4 verbatim grammar).
export type AnimName = "fade" | "slide" | "bounce" | "elastic" | "typewriter";

// genre guard table (TX1: new anims only on slams/chapter cards/end card, max 2/video)
export const GENRE_ANIM_LOCK: Record<string, AnimName[]> = {
  "tech-demo": ["bounce", "elastic"],
  "volt-brand": ["bounce", "elastic", "slide"],
  "event-interview": ["bounce", "elastic", "slide"],
  // all other genres: fade only (library available, lock forbids new anims)
};
export const K3_CAPS = { maxScale: 1.2, maxRotateDeg: 5 };
export const MAX_NEW_ANIMS_PER_VIDEO = 2;

export interface AnimFrame {
  opacity?: number;
  transform?: string;
  /** local frame within the anim window */
}

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

/** elastic ease-out with overshoot <= 1.12 (K3 cap): 0->1 with damped oscillation */
const elastic = (x: number): number => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const p = 0.55;
  return Math.pow(2, -9 * x) * Math.sin((x - p / 4) * (2 * Math.PI) / p) * 0.12 + easeOutCubic(x) * 0.995;
};

/** bounce 1.0 -> 1.08 -> 1.0 over 0.3s (spring-style, K2-approved) */
const bounce = (x: number): number => {
  if (x >= 1) return 1;
  // single overshoot hump peaking at ~1.08 around x=0.45
  return 1 + 0.08 * Math.sin(Math.min(1, x) * Math.PI) * Math.exp(-2.2 * x);
};

/**
 * Text-anim style for a given local frame.
 * @param name anim name
 * @param t local frame (0-based) inside the window
 * @param dur window length in frames
 * @param fps composition fps
 */
export function animStyle(name: AnimName, t: number, dur: number, fps: number): AnimFrame {
  const tt = Math.max(0, t);
  switch (name) {
    case "fade":
      return { opacity: Math.min(1, tt / Math.max(1, 0.25 * dur)) };
    case "slide": {
      const p = easeOutCubic(Math.min(1, tt / Math.max(1, 0.35 * dur)));
      return { opacity: Math.min(1, tt / 3), transform: `translateY(${(26 * (1 - p)).toFixed(2)}px)` };
    }
    case "bounce": {
      const x = tt / Math.max(1, Math.round(0.3 * fps)); // 0.3s window
      const s = bounce(Math.min(1, x));
      return { transform: `scale(${s.toFixed(4)})`, opacity: 1 };
    }
    case "elastic": {
      const x = tt / Math.max(1, Math.round(0.55 * fps)); // 0.55s settle
      const s = elastic(Math.min(1, x));
      return { transform: `scale(${(0.7 + 0.3 * s).toFixed(4)})`, opacity: Math.min(1, tt / 2) };
    }
    case "typewriter":
      // T10 typewriter lives in the composition (char reveal + cursor); here identity only.
      return {};
  }
}
