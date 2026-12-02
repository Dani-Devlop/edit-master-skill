import React from "react";
import { registerRoot } from "remotion";
import { RemotionRoot51 } from "./Root51";
import { RemotionRoot52 } from "./Root52";
import { RemotionRoot55 } from "./Root55";

const AllRoots: React.FC = () =>
  React.createElement(
    React.Fragment,
    null,
    React.createElement(RemotionRoot51),
    React.createElement(RemotionRoot52),
    React.createElement(RemotionRoot55)
  );

registerRoot(AllRoots);
