import React from "react";
import { Composition } from "remotion";
import { makeEvent66 } from "./Event66";
import edl66 from "./event571_edl.json";

// PHASE 66 registration: v66 tech-demo + F22 2.5D hero moves.
// EDL = the OWNER-APPROVED v57.1 EDL verbatim (baseline lock, SKILL.md Phase 65 mandate):
// 2184f = 48f cold open + 2063f body + 72f end card @24fps; captions/cards/grammar untouched.
// F22 windows live in f22_manifest.json (curates + asserts precomputed per frame).
const Comp66 = makeEvent66(edl66);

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
  </React.Fragment>
);
