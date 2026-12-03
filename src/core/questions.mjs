import {
  BASE_COLORS,
  FONTS,
  ICON_LIBRARIES,
  PACKAGE_MANAGERS,
  PROJECT_TYPES,
  SEO,
  STRUCTURES,
  STYLE_DEFAULTS,
  STYLES,
  TESTS,
} from "./options.mjs";
import { baseColorSwatch, FONTS_INFO, STYLE_DESCRIPTIONS } from "./previews.mjs";
import { validateProjectName } from "./project-spec.mjs";

const PROJECT_TYPE_LABELS = {
  dash: "Dashboard (sidebar, header, paleta de comandos, data table)",
  landing: "Landing (hero, seções e footer)",
  minimal: "Mínimo (só a arquitetura)",
};

const STRUCTURE_LABELS = {
  single: "App Router (projeto único)",
  monorepo: "Monorepo com Turborepo (apps/web + packages/config e packages/types)",
};

const YES_NO_LABELS = { yes: "Sim", no: "Não" };

const toOptions = (values, labels = {}) =>
  values.map((value) => ({ value, label: labels[value] ?? value }));

export const QUESTIONS = [
  {
    id: "name",
    kind: "text",
    message: "Nome do projeto",
    validate: validateProjectName,
  },
  {
    id: "projectType",
    kind: "select",
    message: "Tipo de projeto",
    options: toOptions(PROJECT_TYPES, PROJECT_TYPE_LABELS),
  },
  {
    id: "structure",
    kind: "select",
    message: "Estrutura do repositório",
    options: toOptions(STRUCTURES, STRUCTURE_LABELS),
  },
  {
    id: "packageManager",
    kind: "select",
    message: "Gerenciador de pacotes",
    options: toOptions(PACKAGE_MANAGERS),
  },
  {
    id: "test",
    kind: "select",
    message: "Implementar lib de testes? (vitest)",
    options: toOptions(TESTS, YES_NO_LABELS),
  },
  {
    id: "seo",
    kind: "select",
    message: "Adicionar SEO? (metadata, robots, sitemap e imagem Open Graph)",
    options: toOptions(SEO, YES_NO_LABELS),
  },
  {
    id: "style",
    kind: "select",
    message: "Estilo do shadcn",
    options: STYLES.map((style) => ({
      value: style,
      label: style,
      hint: `${STYLE_DESCRIPTIONS[style]} Padrão: ${STYLE_DEFAULTS[style].iconLibrary} / ${STYLE_DEFAULTS[style].font}`,
    })),
  },
  {
    id: "iconLibrary",
    kind: "select",
    message: "Biblioteca de ícones",
    options: toOptions(ICON_LIBRARIES),
    initial: ({ style }) => STYLE_DEFAULTS[style].iconLibrary,
  },
  {
    kind: "select",
    id: "font",
    message: "Fonte",
    fontPreview: true,
    options: FONTS.map((font) => ({
      value: font,
      label: FONTS_INFO[font].name,
      hint: FONTS_INFO[font].category,
    })),
    initial: ({ style }) => STYLE_DEFAULTS[style].font,
  },
  {
    id: "baseColor",
    kind: "select",
    message: "Cor base",
    options: BASE_COLORS.map((color) => ({
      value: color,
      label: `${color.padEnd(8)} ${baseColorSwatch(color)}`,
    })),
    initial: ({ style }) => STYLE_DEFAULTS[style].baseColor,
  },
];
