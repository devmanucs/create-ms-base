// Versões exatas: o código dos templates foi escrito contra estas APIs.
export const BASE_DEPENDENCIES = [
  "@tanstack/react-query@5.108.4",
  "@tanstack/react-table@9.3.1",
  "react-hook-form@7.92.0",
  "@hookform/resolvers@7.0.10",
  "zod@4.6.7",
  "axios@1.21.1",
  "sonner@2.0.8",
  "motion@14.14.0",
  "date-fns@4.4.0",
  "nuqs@2.10.3",
];

export const BASE_DEV_DEPENDENCIES = [
  "@biomejs/biome@2.6.9",
  "@boundaries/eslint-plugin@7.4.5",
  "babel-plugin-react-compiler@1.0.0",
];

export const TEST_DEV_DEPENDENCIES = ["vitest@5.1.2"];

export const DASH_DEV_DEPENDENCIES = ["@faker-js/faker@10.6.0"];

export const REMOVED_DEPENDENCIES = ["prettier", "prettier-plugin-tailwindcss"];

export const BASE_UI_COMPONENTS = ["sonner"];

export const DASH_UI_COMPONENTS = [
  "sidebar",
  "breadcrumb",
  "command",
  "table",
  "select",
  "empty",
  "kbd",
  "separator",
];

// Piso do Vitest 5, do rolldown e do faker; abaixo disso o gerenciador pula binários nativos.
export const MIN_NODE_VERSION = [22, 13];
