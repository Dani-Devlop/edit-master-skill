// PHASE 37 - captions data + keyword styling (T2 two-font karaoke)
import data from "./captions_master.json";

export interface Word {
  word: string;
  start: number;
  end: number;
  speaker: string;
}
export interface Seg {
  text: string;
  speaker: string;
  start: number;
  end: number;
}

export const WORDS = data.words as Word[];
export const SEGS = data.segments as Seg[];
export const MASTER_DUR = data.master_duration as number;

// keyword set -> Playfair italic treatment (spoken-content words only)
const KEYWORDS = new Set([
  "change", "pain", "staying", "fear", "changing", "action", "execution",
  "ambitious", "nothing", "immediate", "uncomfortable", "mirror", "blessing",
  "talk", "motivated", "guys", "frustrating",
]);
export const isKeyword = (w: string) => {
  const k = w.toLowerCase().replace(/[^a-z]/g, "");
  return KEYWORDS.has(k);
};

export const frameAt = (sec: number) => Math.round(sec * 30);

// segment active at time t (master seconds)
export const segAt = (t: number): Seg | null => {
  // caption suppression windows: scene-text (slam/ring/quote/graph) carries the
  // spoken words there - avoids double text and layout collisions
  const SUPPRESS: Array<[number, number]> = [
    [24.15, 25.85], [26.55, 28.35], [58.2, 64.05], [64.25, 67.45], [68.75, 76.35],
  ];
  for (const [a, b] of SUPPRESS) if (t >= a && t <= b) return null;
  for (const s of SEGS) {
    if (t >= s.start && t <= s.end + 0.12) return s;
  }
  return null;
};
export const wordsOf = (s: Seg): Word[] =>
  WORDS.filter((w) => w.start >= s.start - 0.05 && w.end <= s.end + 0.05);
