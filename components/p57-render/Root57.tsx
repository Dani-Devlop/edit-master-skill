import React from "react";
import { Composition } from "remotion";
import { makeEvent57 } from "./Event57";
import edl57 from "./event57_edl.json";

// PHASE 57 registration: EDIT#6 tech/screen-demo talking-head (F21 grammar).
// A = F21 full (default fit, G1 9.2). Variant B NOT built (no numbers/specs in transcript, logged).
// 2184 frames = 48f cold open + 2063f body + 1f gap + 72f end card @24fps = 91.0s.
const Comp57 = makeEvent57(edl57);

export const RemotionRoot57: React.FC = () => (
  <React.Fragment>
    <Composition
      id="Event57A"
      component={Comp57 as React.FC<Record<string, unknown>>}
      durationInFrames={2184}
      fps={24}
      width={720}
      height={1280}
      defaultProps={{}}
    />
  </React.Fragment>
);
