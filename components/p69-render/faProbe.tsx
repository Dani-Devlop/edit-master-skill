// PHASE 69 TX2: FA (Persian) shaping + contrast probe composition.
// Renders a representative Persian caption on the v53 plate with Vazirmatn, RTL layout,
// ZWNJ handling and PL9 auto-fit. Evidence still -> shaping assert (no broken glyphs) +
// contrast >= 4.5:1 (computed in rtl69.plateContrast). NOT burned into the v69 master.
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { INTER } from "./theme45";
import { vazirFontFace, rtlStyle, fitPersian, plateContrast, ZWNJ } from "./rtl69";

const FA_LINES = [
  "اینستاگرام خانه\u200Cی جدید ولاگ روزانه است",
  "یوتیوب دیگر ویدیوهای او را پیشنهاد نمی\u200Cدهد",
  "بازدیدها در حال کاهش است",
];

const Shadow = { textShadow: "0 2px 14px rgba(0,0,0,0.60), 0 0 6px rgba(0,0,0,0.35)" } as const;

export const FAProbe69: React.FC = () => {
  const fontFace = vazirFontFace(staticFile("fonts/Vazirmatn-Regular.ttf"),
                                 staticFile("fonts/Vazirmatn-Bold.ttf"));
  const contrast = plateContrast();
  return (
    <AbsoluteFill style={{ backgroundColor: "#101418" }}>
      <style>{fontFace}</style>
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
        {/* replica of the v53 caption plate */}
        <div style={{
          marginTop: 833, background: "rgba(10,10,12,0.55)", borderRadius: 18,
          padding: "14px 26px", maxWidth: 640, boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
        }}>
          {FA_LINES.map((ln, i) => (
            <div key={i} style={{
              ...rtlStyle(),
              fontFamily: "Vazirmatn, sans-serif",
              fontWeight: 700,
              fontSize: fitPersian(ln),
              lineHeight: 1.55,
              color: "#FFFFFF",
              ...Shadow,
            }}>
              {ln}
            </div>
          ))}
        </div>
        {/* meta line: EN probe row + contrast readout (also proves FA/EN mix renders) */}
        <div style={{
          marginTop: 26, fontFamily: INTER, fontWeight: 700, fontSize: 16,
          color: "#C8CDD4", letterSpacing: 1,
        }}>
          ZWNJ probe: {(ZWNJ)} | contrast {contrast.toFixed(2)}:1 {contrast >= 4.5 ? "PASS" : "FAIL"}
        </div>
        {/* RTL number+latin mix row */}
        <div style={{
          marginTop: 8, direction: "rtl", fontFamily: "Vazirmatn, sans-serif",
          fontWeight: 400, fontSize: 18, color: "#E8833A",
        }}>
          ویدیو ۱۲ از ۲۰ — YouTube 2018
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
