// PHASE 69 TX2: FA/EN SUPPORT (registered; NOT burned into v69 master — feature-registered
// per owner protocol, FA SRT delivered for testing).
// - Vazirmatn font (SIL OFL 1.1) via @font-face + staticFile.
// - RTL layout helper: dir=rtl, ZWNJ (\u200C) preserved, HarfBuzz shaping is performed by
//   Chromium (Remotion render engine) automatically.
// - Persian auto-fit (PL9): width-estimate via Vazirmatn factor, max 640px plate width.
// - Contrast helper: WCAG ratio on the v53 plate fill (rgba(10,10,12,0.55) over black).
export const VAZIR_REG = "Vazirmatn";
export const ZWNJ = "\u200C";

export const FONT_FACES_FA = `
@font-face { font-family: 'Vazirmatn'; src: url('${"" /* resolved at runtime via staticFile in component */}')
`;

export const vazirFontFace = (regularUrl: string, boldUrl: string) => `
@font-face { font-family: 'Vazirmatn'; font-weight: 400; src: url('${regularUrl}') format('truetype'); }
@font-face { font-family: 'Vazirmatn'; font-weight: 700; src: url('${boldUrl}') format('truetype'); }
`;

/** RTL style for a Persian text block */
export const rtlStyle = (): React.CSSProperties => ({
  direction: "rtl",
  unicodeBidi: "isolate",
  textAlign: "center",
  fontFeatureSettings: '"kern" 1, "liga" 1',
});

/** Persian auto-fit (PL9): returns font size fitting maxWidth px (Vazirmatn avg factor 0.545) */
export function fitPersian(text: string, base = 44, maxWidth = 640): number {
  const w = (fs: number) => [...text].length * 0.545 * fs;
  for (const fs of [base, 40, 36, 32, 30, 28, 26, 24]) {
    if (w(fs) <= maxWidth) return fs;
  }
  return 24;
}

/** WCAG contrast ratio (white text on the v53 plate: rgba(10,10,12,0.55) over black) */
export function plateContrast(): number {
  const blend = (fg: number, alpha: number, bg: number) => fg * alpha + bg * (1 - alpha);
  // plate over worst-case black video background
  const r = blend(10, 0.55, 0), g = blend(10, 0.55, 0), b = blend(12, 0.55, 0);
  const lum = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const L1 = lum(255) * 0.2126 + lum(255) * 0.7152 + lum(255) * 0.0722; // white text
  const L2 = lum(r) * 0.2126 + lum(g) * 0.7152 + lum(b) * 0.0722;
  return (L1 + 0.05) / (L2 + 0.05);
}

/** ZWNJ-safe word split (keeps ZWNJ attached to its word) */
export function splitFaWords(text: string): string[] {
  return text.split(" ").filter((w) => w.length > 0);
}
