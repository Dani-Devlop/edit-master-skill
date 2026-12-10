import React from "react";
import { Composition } from "remotion";
import { makeEvent66 } from "./Event66";
import { makeEvent68 } from "./Event68";
import { makeEvent69 } from "./Event69";
import { FAProbe69 } from "./faProbe";
import edl66 from "./event571_edl.json";

// PHASE 66 registration: v66 tech-demo + F22 2.5D hero moves.
// EDL = the OWNER-APPROVED v57.1 EDL verbatim (baseline lock, SKILL.md Phase 65 mandate):
// 2184f = 48f cold open + 2063f body + 72f end card @24fps; captions/cards/grammar untouched.
// F22 windows live in f22_manifest.json (curates + asserts precomputed per frame).
// PHASE 68: Event68A added (v68 = v66 + PRO EDIT SUITE layers: grain/aberration/kinetic/
// typewriter); Event66A stays registered UNTOUCHED for the [v66|v68] no-regress guard.
// PHASE 69: Event69A added (v69 = v68 + motion blur / text-anim library / kinetic beat-snap).
// Event66A + Event68A stay registered UNTOUCHED for the [v66|v68|v69] no-regress guard.
// FAProbe69: TX2 Persian shaping/contrast probe (evidence still; NOT part of the master).
const Comp66 = makeEvent66(edl66);
const Comp68 = makeEvent68(edl66);
const Comp69 = makeEvent69(edl66);

export const RemotionRoot66: React.FC = () => (
  <React.Fragment>
    <Composition
      id="Event66A"
      component={Comp66 as React.FC<Record<string, unknown>>}
      durationInFrames={2184}
      fps={24}
      width={720}
      height={1280}
      defaultProps={{}}
    />
    <Composition
      id="Event68A"
      component={Comp68 as React.FC<Record<string, unknown>>}
      durationInFrames={2184}
      fps={24}
      width={720}
      height={1280}
      defaultProps={{}}
    />
    <Composition
      id="Event69A"
      component={Comp69 as React.FC<Record<string, unknown>>}
      durationInFrames={2184}
      fps={24}
      width={720}
      height={1280}
      defaultProps={{}}
    />
    <Composition
      id="FAProbe69"
      component={FAProbe69}
      durationInFrames={30}
      fps={24}
      width={720}
      height={1280}
      defaultProps={{}}
    />
  </React.Fragment>
);
