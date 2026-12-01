import React from "react";
import { Composition } from "remotion";
import { VoltReel51A } from "./Volt51A";
import { VoltReel51B } from "./Volt51B";

// PHASE 51 registration: fix-pass A (volt facecard) + style-variant B (v39 pixel worlds)
export const RemotionRoot51: React.FC = () => (
  <React.Fragment>
    <Composition
      id="VoltReel51A"
      component={VoltReel51A as React.FC<Record<string, unknown>>}
      durationInFrames={1332}
      fps={30}
      width={720}
      height={1280}
      defaultProps={{ target: "ig" }}
    />
    <Composition
      id="VoltReel51B"
      component={VoltReel51B as React.FC<Record<string, unknown>>}
      durationInFrames={1332}
      fps={30}
      width={720}
      height={1280}
      defaultProps={{ target: "ig" }}
    />
  </React.Fragment>
);
