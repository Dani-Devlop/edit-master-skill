// PHASE 45-R3 — Remotion 4.0.547 local (ENGINE LOCK). No overrides needed:
// fonts via staticFile @font-face, H.264 output via CLI flags.
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
