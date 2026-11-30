import React from "react";
import { Composition } from "remotion";
import { VoltReel50 } from "./Volt50";

// PHASE 50 EDIT#3 registration (outdoor walking talking-head, IG target)
export const RemotionRoot50: React.FC = () => (
  <Composition
    id="VoltReel50"
    component={VoltReel50 as React.FC<Record<string, unknown>>}
    durationInFrames={1332}
    fps={30}
    width={720}
    height={1280}
    defaultProps={{ target: "ig" }}
  />
);
