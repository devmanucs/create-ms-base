import { PRESET_BASE_COLORS, PRESET_FONTS, PRESET_STYLES } from "shadcn/preset";

export const PROJECT_TYPES = ["dash", "landing", "minimal"];

export const STRUCTURES = ["single", "monorepo"];

export const PACKAGE_MANAGERS = ["pnpm", "bun", "yarn"];

export const TESTS = ["yes", "no"];

export const SEO = ["yes", "no"];

export const ICON_LIBRARIES = ["hugeicons", "phosphor", "lucide"];

export const STYLES = PRESET_STYLES;

export const FONTS = PRESET_FONTS;

// O registry online do shadcn recusa "gray" (400), embora o pacote 4.23.1 ainda a liste.
export const BASE_COLORS = PRESET_BASE_COLORS.filter((color) => color !== "gray");

// Padrões de cada estilo no shadcn 4.23.1; o pacote não exporta esse mapa.
export const STYLE_DEFAULTS = {
  nova: {
    iconLibrary: "lucide",
    font: "geist",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
  vega: {
    iconLibrary: "lucide",
    font: "inter",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
  maia: {
    iconLibrary: "hugeicons",
    font: "figtree",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
  lyra: {
    iconLibrary: "phosphor",
    font: "jetbrains-mono",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
  mira: {
    iconLibrary: "hugeicons",
    font: "inter",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
  luma: {
    iconLibrary: "lucide",
    font: "inter",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
  sera: {
    iconLibrary: "lucide",
    font: "noto-sans",
    fontHeading: "playfair-display",
    baseColor: "taupe",
  },
  rhea: {
    iconLibrary: "lucide",
    font: "inter",
    fontHeading: "inherit",
    baseColor: "neutral",
  },
};
