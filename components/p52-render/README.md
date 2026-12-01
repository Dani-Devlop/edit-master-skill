# p52-render — v52 RAW-WALK (F19, footage-first)

PHASE 52 master: `download/v52_rawwalk_master.mp4` (41.98s, 720x1280@30, -13.9 LUFS / TP -2.3 post-AAC).

- Composition `RawWalk52` (Root52.tsx, 1258f): cold-open replay (speech 9.30-11.30s,
  ONE top title) + full live take + 2 dim slams + chin-anchored punch-ins + fade-to-black
  end line. W1-W8 spec in `docs/GENRE_INDEX.md` (F19 row) + SKILL.md (PHASE 52 section).
- EDL = data (`src/walk52_edl.json`) built by `scripts/p52/p52_edl.py` from v50 ASR words;
  caption cues <=7 words, band y845-947 (below measured chin box 833), 2 slams, 2 punches.
- FRAME-CONTEXT RULE (regression from this phase): `useCurrentFrame()` must be called
  INSIDE the Sequence child component — in the parent it reads the ROOT frame and every
  fade clamps to invisible (first v52 render shipped silent overlays).
- Audio: numpy chain in `scripts/p52/p52_audio.py` (wind gating -23.3dB under voice,
  V50-F4 clarity chain, 'Dreams Become Real' bed -18dB, PL1 limiter to -14 LUFS).
- Engine lock: Remotion 4.0.547 local; rendered in 2 chunks (0-628 / 629-1257), spliced,
  muxed with mix52_final.wav (aac 192k), loudness verified POST-AAC.
