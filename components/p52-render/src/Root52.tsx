import React from "react";
import { Composition } from "remotion";
import { RawWalk52 } from "./RawWalk52";

// PHASE 52 registration: F19 raw-walk (footage-first), variant A only.
export const RemotionRoot52: React.FC = () => (
  <React.Fragment>
    <Composition
      id="RawWalk52"
      component={RawWalk52 as React.FC<Record<string, unknown>>}
      durationInFrames={1258}
      fps={30}
      width={720}
      height={1280}
      defaultProps={{}}
    />
  </React.Fragment>
);
