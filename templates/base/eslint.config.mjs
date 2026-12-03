import boundaries from "@boundaries/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const PRESENTATION = ["app", "feature", "ds", "ui", "layout"];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "boundaries/elements-single-match": true,
      "boundaries/elements": [
        { type: "app", pattern: "src/app", partialMatch: false },
        { type: "feature", pattern: "src/features/*", capture: ["feature"], partialMatch: false },
        { type: "ds", pattern: "src/components/ds", partialMatch: false },
        { type: "ui", pattern: "src/components/ui", partialMatch: false },
        { type: "layout", pattern: "src/components/layout", partialMatch: false },
        { type: "core", pattern: "src/core", partialMatch: false },
        { type: "hooks", pattern: "src/hooks", partialMatch: false },
        { type: "config", pattern: "src/config", partialMatch: false },
        { type: "provider", pattern: "src/providers", partialMatch: false },
        { type: "theme", pattern: "src/themes", partialMatch: false },
      ],
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "boundaries/dependencies": [
        "error",
        {
          default: "allow",
          policies: [
            {
              from: { element: { type: "feature" } },
              disallow: {
                to: { element: { type: "feature", captured: { feature: "!{{ from.element.captured.feature }}" } } },
              },
              message:
                "Uma feature não importa outra. Extraia só o que for realmente transversal para core, hooks ou ds.",
            },
            {
              from: { element: { type: "hooks" } },
              disallow: { to: { element: { types: { anyOf: PRESENTATION } } } },
              message: "Hooks globais servem às telas; eles não dependem de tela nem de feature.",
            },
            {
              from: { element: { type: "core" } },
              disallow: { to: { element: { types: { anyOf: [...PRESENTATION, "provider"] } } } },
              message: "core é infraestrutura e não conhece camadas de apresentação.",
            },
            {
              from: { element: { type: "ui" } },
              disallow: {
                to: {
                  element: {
                    types: { anyOf: ["app", "feature", "ds", "layout", "config", "provider", "theme"] },
                  },
                },
              },
              message: "components/ui é a base gerada pelo shadcn e não conhece camadas superiores.",
            },
            {
              from: { element: { type: "ds" } },
              disallow: { to: { element: { types: { anyOf: ["app", "feature", "layout"] } } } },
              message: "O Design System não conhece telas nem features.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/core/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "axios",
              message: "Axios só é importado em src/core. Use os hooks de @/hooks/use-crud.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='useEffect']",
          message: "Evite useEffect: derive o estado no render ou use uma API declarativa.",
        },
        {
          selector: "CallExpression[callee.object.name='React'][callee.property.name='useEffect']",
          message: "Evite useEffect: derive o estado no render ou use uma API declarativa.",
        },
      ],
    },
  },
  {
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", ".agents/**", ".claude/**", "next-env.d.ts"]),
]);

export default eslintConfig;
