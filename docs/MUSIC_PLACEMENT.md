# MUSIC PLACEMENT — learned where music serves, where silence serves

> Permanent module (PHASE 55, M8). After every owner verdict, append what worked /
> what failed. Future edits inherit these entries; a complaint like "music wrong here"
> logs the segment + a rule fix. Artifacts per edit: `music_map.json` (per segment
> {start, end, decision, level_dB, reason, tone_tags}) + `music_manifest.json` +
> duck spectrogram + segment timeline diagram.

## M8 decision rules (P2, permanent)

- vulnerable/emotional confession lines -> music OFF or <= -24dB; keep room ambient;
  0.4-0.8s silence breath AFTER the line.
- hook/cold-open -> short HIT, then bed enters <= -18dB ONLY if tone not intimate;
  intimate tone = stay OFF until the first section change.
- listicle/data-viz/canvas/montage/b-roll segments -> bed ON -14..-18dB ducked.
- high-energy/fast-cut segments -> bed forward -10..-14dB + beat-synced cuts.
- outro/CTA -> bed swell + final hit + 1.2s fade.
- dropout 0.3-0.5s BEFORE a key slam line = emphasis tool (or pad entering AT the
  line when ambience is masked under continuous voice).
- meaningful ambient (wind/street/crowd/characterful room tone) -> ambient IS the bed
  for those segments; music optional layer <= -20dB.

## Entries

### v55 — indoor sofa talking-head, personal hot-take opinion monologue (2026-12-02)

- Footage class: indoor-static selfie, handheld micro-motion (flow 1.61 px/f), ambient
  room tone raw -7.3dB under voice, intimate conversational tone.
- Map (5 segments): hook HIT -13dB -> ambient IS the bed (gaps gated -23.6dB) ->
  PAD -24dB under the key line (enters AT "strike me down..." — the entrance IS the
  emphasis signal because ambience sits masked under continuous voice) -> ambient only
  (punchline lands dry) -> endcard swell + HIT -12dB + 1.2s fade.
- Track: 'Dreams Become Real' — Kevin MacLeod (incompetech.com), CC BY 4.0 (R1),
  BPM 152 measured, quietest sustained piano of the 4 fetched candidates.
- WORKED (owner picked M8-auto; pending eyeball verdict): no continuous bed on an
  intimate opinion monologue — room tone carries the intimacy; sparse piano accents
  mark hook / key line / outro without glazing the whole clip.
- RULE CONFIRMED: P2 hook rule (intimate tone -> HIT then bed stays OFF) applied
  unchanged from spec; first live M8 map shipped with music_map.json v1.

### v52 (retroactive note, 2026-12-02)

- Outdoor emotional support monologue: constant -18dB piano bed ('Dreams Become Real')
  worked there because the tone was supportive encouragement, not intimate confession;
  ambient (wind) was gated -23.3dB in gaps. Filed as the contrast case for the
  intimate-vs-supportive bed decision.

### v56 — multi-cam award-stage event interview, public confident tone (2026-12-02)

- Footage class: stage A-cam (suit + red tie + headset mic) + audience/guest cutaways;
  venue ambience raw **-4.6dB under voice — the hottest yet** (crowd/PA, near-speech in
  some gaps). Owner PREF-UI Q3=2 (SOFT BED) overrides the M8-auto default.
- Map (3 segments): hook HIT -13dB -> continuous soft bed -18dB base DUCKED to -23.5dB
  under speech (200ms ramps) -> endcard swell + HIT -12dB + 1.4s fade.
- VENUE-ADAPTIVE GATE (new): fixed-depth gating failed (-7.6dB residual vs -20..-24
  target). Per-run rule: each gap >=0.5s is pulled to -22dB under voice individually
  (attenuation = clip(lvl_db + 22, 0, 30), low band extra -6dB). Long-gap residual
  measured **-22.0dB** — in band. Gap levels ranged -2.7 to -21.6dB -> attenuations
  0-19.3dB per gap.
- Track: 'Life of Riley' — Kevin MacLeod (incompetech.com), CC BY 4.0 (R1), BPM 103.4,
  confident/upbeat — matches the award-stage tone; HIT cut at the track's strongest
  onset (27.7s).
- WORKED: ducking envelope keeps the bed alive in gaps without glazing speech; the
  adaptive gate preserves crowd presence at -22dB instead of killing it.
- RULE EXTENDED: "venue-adaptive per-run attenuation" replaces fixed-depth gating for
  loud venues; intimate rule (v55) unchanged for intimate footage.
