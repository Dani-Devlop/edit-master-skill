import React from "react";
import { Composition } from "remotion";
import { Sofa55 } from "./Sofa55";

// PHASE 55 registration: v37-clean talking-head (v53 plates) on the sofa clip, variant A only.
// 755 frames = 54f cold-open + 632f body + 18f fade + 51f end card @30fps = 25.17s.
export const RemotionRoot55: React.FC = () => (
  <React.Fragment>
    <Composition
      id="Sofa55"
      component={Sofa55 as React.FC<Record<string, unknown>>}
      durationInFrames={755}
      fps={30}
      width={720}
      height={1280}
      defaultProps={{}}
    />
  </React.Fragment>
);
