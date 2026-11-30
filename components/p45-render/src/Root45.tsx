import React from "react";
import { Composition } from "remotion";
import { VoltReel45 } from "./Volt45";

// Register the v45 volt composition; target preset picked via --props '{"target":"ig"|"shorts"|"tiktok"}'
export const RemotionRoot45: React.FC = () => (
  <Composition
    id="VoltReel45"
    component={VoltReel45 as React.FC<Record<string, unknown>>}
    durationInFrames={1372}
    fps={30}
    width={720}
    height={1280}
    defaultProps={{ target: "ig" }}
  />
);
