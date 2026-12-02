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
