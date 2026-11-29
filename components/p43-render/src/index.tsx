import React from "react";
import { registerRoot } from "remotion";
import { RemotionRoot43 } from "./Car43";
import { RemotionRoot43Volt } from "./Volt43";

const P43Root: React.FC = () => (
  <>
    <RemotionRoot43 />
    <RemotionRoot43Volt />
  </>
);

registerRoot(P43Root);
