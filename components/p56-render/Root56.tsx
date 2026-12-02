import React from "react";
import { Composition } from "remotion";
import { makeEvent } from "./Event56";
import edlA from "./event56_edl_a.json";
import edlB from "./event56_edl_b.json";

// PHASE 56 registration: EDIT#5 event interview, v37-clean event variant.
// A = clean (default fit, gate 9.0) | B = A + F20 S8-style stat overlays (numbers 36/15/2).
// 1589 frames = 96f cold-open + 1430f body + 18f fade + 2f + 48f end card @30fps = 52.97s.
const CompA = makeEvent(edlA);
const CompB = makeEvent(edlB);

export const RemotionRoot56: React.FC = () => (
  <React.Fragment>
    <Composition
      id="Event56A"
      component={CompA as React.FC<Record<string, unknown>>}
      durationInFrames={1589}
      fps={30}
      width={720}
      height={1280}
      defaultProps={{}}
    />
    <Composition
      id="Event56B"
      component={CompB as React.FC<Record<string, unknown>>}
      durationInFrames={1589}
      fps={30}
      width={720}
      height={1280}
      defaultProps={{}}
    />
  </React.Fragment>
);
