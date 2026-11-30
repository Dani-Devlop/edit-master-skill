import React from "react";
import { Composition } from "remotion";
import { VoltReel46 } from "./Volt46";

// Register the v46 volt composition (BF bottom-fill); target preset picked via --props '{"target":"ig"|"shorts"|"tiktok"}'
export const RemotionRoot46: React.FC = () => (
  <Composition
    id="VoltReel46"
    component={VoltReel46 as React.FC<Record<string, unknown>>}
    durationInFrames={1372}
    fps={30}
    width={720}
    height={1280}
    defaultProps={{ target: "ig" }}
  />
);
