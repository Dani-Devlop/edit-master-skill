import React from "react";
import { registerRoot } from "remotion";
import { RemotionRoot56 } from "./Root56";
import { RemotionRoot57 } from "./Root57";

const AllRoots: React.FC = () =>
  React.createElement(
    React.Fragment,
    null,
    React.createElement(RemotionRoot56),
  React.createElement(RemotionRoot57)
  );

registerRoot(AllRoots);
