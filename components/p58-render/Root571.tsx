import React from "react";
import { Composition } from "remotion";
import { makeEvent571 } from "./Event571";
import edl571 from "./event571_edl.json";

// PHASE 58 registration: v57.1 creative pass (C1-C7) on the v57 tech/screen-demo master.
// Same timeline as v57 (2184f = 48f cold open + 2063f body + 72f end card @24fps = 91.0s):
// audio untouched (mix57_final.wav muxed back), D1/D2/captions verbatim, new layers =
// C2 zoom grammar, C3 card drops, C4 transitions, P5/PL9 measured end-card auto-fit.
const Comp571 = makeEvent571(edl571);

export const RemotionRoot571: React.FC = () => (
  <React.Fragment>
    <Composition
      id="Event571A"
      component={Comp571 as React.FC<Record<string, unknown>>}
      durationInFrames={2184}
      fps={24}
      width={720}
      height={1280}
      defaultProps={{}}
    />
  </React.Fragment>
);
