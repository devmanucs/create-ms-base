// Descrições dos changelogs oficiais do shadcn/ui (2025-12-shadcn-create, 2026-03-luma,
// 2026-04-sera, 2026-05-rhea).
export const STYLE_DESCRIPTIONS = {
  vega: "O visual clássico do shadcn/ui.",
  nova: "Menos padding e margem, para layouts compactos.",
  maia: "Suave e arredondado, com espaçamento generoso.",
  lyra: "Quadrado e anguloso. Combina com fontes mono.",
  mira: "Compacto, feito para interfaces densas.",
  luma: "Geometria arredondada, elevação suave e layouts arejados.",
  sera: "Minimalista e editorial: controles sublinhados e títulos em caixa alta.",
  rhea: "Um Luma mais compacto: menos espaçamento e superfícies mais densas.",
};

export const FONTS_INFO = {
  inter: { name: "Inter", category: "sem serifa" },
  "noto-sans": { name: "Noto Sans", category: "sem serifa" },
  "nunito-sans": { name: "Nunito Sans", category: "sem serifa" },
  figtree: { name: "Figtree", category: "sem serifa" },
  roboto: { name: "Roboto", category: "sem serifa" },
  raleway: { name: "Raleway", category: "sem serifa" },
  "dm-sans": { name: "DM Sans", category: "sem serifa" },
  "public-sans": { name: "Public Sans", category: "sem serifa" },
  outfit: { name: "Outfit", category: "sem serifa" },
  "jetbrains-mono": { name: "JetBrains Mono", category: "mono" },
  geist: { name: "Geist", category: "sem serifa" },
  "geist-mono": { name: "Geist Mono", category: "mono" },
  lora: { name: "Lora", category: "serifada" },
  merriweather: { name: "Merriweather", category: "serifada" },
  "playfair-display": { name: "Playfair Display", category: "serifada" },
  "noto-serif": { name: "Noto Serif", category: "serifada" },
  "roboto-slab": { name: "Roboto Slab", category: "serifada (slab)" },
  oxanium: { name: "Oxanium", category: "display" },
  manrope: { name: "Manrope", category: "sem serifa" },
  "space-grotesk": { name: "Space Grotesk", category: "sem serifa" },
  montserrat: { name: "Montserrat", category: "sem serifa" },
  "ibm-plex-sans": { name: "IBM Plex Sans", category: "sem serifa" },
  "source-sans-3": { name: "Source Sans 3", category: "sem serifa" },
  "instrument-sans": { name: "Instrument Sans", category: "sem serifa" },
  "eb-garamond": { name: "EB Garamond", category: "serifada" },
  "instrument-serif": { name: "Instrument Serif", category: "serifada" },
};

// Degraus 50, 200, 400, 600, 800 e 950 de cada cor base no shadcn 4.23.1.
const BASE_COLOR_SCALES = {
  neutral: ["98.5% 0 0", "92.2% 0 0", "70.8% 0 0", "43.9% 0 0", "26.9% 0 0", "14.5% 0 0"],
  stone: [
    "98.5% 0.001 106.423",
    "92.3% 0.003 48.717",
    "70.9% 0.01 56.259",
    "44.4% 0.011 73.639",
    "26.8% 0.007 34.298",
    "14.7% 0.004 49.25",
  ],
  zinc: [
    "98.5% 0 0",
    "92% 0.004 286.32",
    "70.5% 0.015 286.067",
    "44.2% 0.017 285.786",
    "27.4% 0.006 286.033",
    "14.1% 0.005 285.823",
  ],
  gray: [
    "98.5% 0.002 247.839",
    "92.8% 0.006 264.531",
    "70.7% 0.022 261.325",
    "44.6% 0.03 256.802",
    "27.8% 0.033 256.848",
    "13% 0.028 261.692",
  ],
  mauve: [
    "98.5% 0 0",
    "92.2% 0.005 325.62",
    "71.1% 0.019 323.02",
    "43.5% 0.029 321.78",
    "26.3% 0.024 320.12",
    "14.5% 0.008 326",
  ],
  olive: [
    "98.8% 0.003 106.5",
    "93% 0.007 106.5",
    "73.7% 0.021 106.9",
    "46.6% 0.025 107.3",
    "28.6% 0.016 107.4",
    "15.3% 0.006 107.1",
  ],
  mist: [
    "98.7% 0.002 197.1",
    "92.5% 0.005 214.3",
    "72.3% 0.014 214.4",
    "45% 0.017 213.2",
    "27.5% 0.011 216.9",
    "14.8% 0.004 228.8",
  ],
  taupe: [
    "98.6% 0.002 67.8",
    "92.2% 0.005 34.3",
    "71.4% 0.014 41.2",
    "43.8% 0.017 39.3",
    "26.8% 0.011 36.5",
    "14.7% 0.004 49.3",
  ],
};

// OKLCH → sRGB (fórmulas de Björn Ottosson), limitado ao gamut.
export function oklchToRgb(value) {
  const [lightness, chroma, hueDegrees] = value.split(" ").map(Number.parseFloat);
  const l = lightness / 100;
  const hue = (hueDegrees * Math.PI) / 180;
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  const lc = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mc = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const sc = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc,
    -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc,
    -0.0041960863 * lc - 0.7034186147 * mc + 1.707614701 * sc,
  ];

  return linear.map((channel) => {
    const gamma = channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;

    return Math.round(Math.min(1, Math.max(0, gamma)) * 255);
  });
}

// Blocos com cor real (truecolor ANSI), do mais claro ao mais escuro.
export function baseColorSwatch(baseColor) {
  return BASE_COLOR_SCALES[baseColor]
    .map((value) => `\x1b[48;2;${oklchToRgb(value).join(";")}m   \x1b[0m`)
    .join("");
}

export const presetPreviewUrl = (presetCode) => `https://ui.shadcn.com/create?preset=${presetCode}`;
