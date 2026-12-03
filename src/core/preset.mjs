import { DEFAULT_PRESET_CONFIG, encodePreset } from "shadcn/preset";

import { STYLE_DEFAULTS } from "./options.mjs";

// Tema e cor dos gráficos acompanham a cor base, como nos presets do próprio shadcn.
export function toPresetCode({ style, iconLibrary, font, baseColor }) {
  return encodePreset({
    ...DEFAULT_PRESET_CONFIG,
    style,
    iconLibrary,
    font,
    fontHeading: STYLE_DEFAULTS[style].fontHeading,
    baseColor,
    theme: baseColor,
    chartColor: baseColor,
  });
}
