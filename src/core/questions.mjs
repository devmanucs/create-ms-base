import {
  BASE_COLORS,
  FONTS,
  ICON_LIBRARIES,
  PACKAGE_MANAGERS,
  PROJECT_TYPES,
  SEO,
  STYLE_DEFAULTS,
  STYLES,
  TESTS,
} from "./options.mjs";
import { validateProjectName } from "./project-spec.mjs";

const PROJECT_TYPE_LABELS = {
  dash: "Dashboard (sidebar, header, paleta de comandos, data table)",
  landing: "Landing (hero, seções e footer)",
  minimal: "Mínimo (só a arquitetura)",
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
    options: toOptions(STYLES),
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
    options: toOptions(FONTS),
    initial: ({ style }) => STYLE_DEFAULTS[style].font,
  },
  {
    id: "baseColor",
    kind: "select",
    message: "Cor base",
    options: toOptions(BASE_COLORS),
    initial: ({ style }) => STYLE_DEFAULTS[style].baseColor,
  },
];
