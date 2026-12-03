import { REMOVED_DEPENDENCIES } from "./dependencies.mjs";

// Falha alto quando o texto gerado pelo shadcn não tem o trecho esperado.
export function replaceExact(text, from, to) {
  if (!text.includes(from)) {
    throw new Error(`Trecho esperado não encontrado: ${from}`);
  }

  return text.replace(from, to);
}

export function editPackageJson(pkg, { withTests }) {
  const without = (deps = {}) =>
    Object.fromEntries(
      Object.entries(deps).filter(([name]) => !REMOVED_DEPENDENCIES.includes(name)),
    );
  const check = "biome format . && eslint && tsc --noEmit";

  return {
    ...pkg,
    scripts: {
      dev: "next dev",
      build: "next build",
      start: "next start",
      lint: "eslint",
      format: "biome format --write .",
      "format:check": "biome format .",
      typecheck: "tsc --noEmit",
      "generate:module": "node scripts/generate-module.mjs",
      ...(withTests && { test: "vitest run" }),
      check: withTests ? `${check} && vitest run` : check,
    },
    dependencies: without(pkg.dependencies),
    devDependencies: without(pkg.devDependencies),
  };
}

export function editComponentsJson(config) {
  return {
    ...config,
    tailwind: { ...config.tailwind, css: "src/themes/globals.css" },
    aliases: {
      components: "@/components",
      utils: "@/core/utils/cn",
      ui: "@/components/ui",
      lib: "@/core",
      hooks: "@/hooks",
    },
  };
}

export function editTsconfig(tsconfig) {
  return {
    ...tsconfig,
    compilerOptions: {
      ...tsconfig.compilerOptions,
      paths: {
        "@/*": ["./src/*"],
        "@ds/*": ["./src/components/ds/*"],
      },
    },
  };
}

export function editRootLayout(source, { withSeo }) {
  const providersImport = 'import { AppProviders } from "@/providers/app-providers"';
  const steps = [
    ['import "./globals.css"', 'import "@/themes/globals.css"'],
    [
      'import { ThemeProvider } from "@/components/theme-provider"',
      withSeo
        ? `import { SITE_METADATA } from "@/config/site-metadata"\n${providersImport}`
        : providersImport,
    ],
    ['from "@/lib/utils"', 'from "@/core/utils/cn"'],
    ['lang="en"', 'lang="pt-BR"'],
    ["<ThemeProvider>{children}</ThemeProvider>", "<AppProviders>{children}</AppProviders>"],
    ...(withSeo
      ? [
          [
            "export default function RootLayout",
            "export const metadata = SITE_METADATA;\n\nexport default function RootLayout",
          ],
        ]
      : []),
  ];
  return removeUnusedFonts(
    steps.reduce((text, [from, to]) => replaceExact(text, from, to), source),
  );
}

// O layout do preset importa Geist e Geist_Mono mesmo quando a fonte escolhida é outra.
function removeUnusedFonts(source) {
  return source.replace(/import \{([^}]+)\} from "next\/font\/google"/, (_, names) => {
    const used = names
      .split(",")
      .map((name) => name.trim())
      .filter((name) => new RegExp(`\\b${name}\\(`).test(source));

    return `import { ${used.join(", ")} } from "next/font/google"`;
  });
}

export function editEnvExample(source) {
  return `${source}\n# URL pública do site, usada em metadataBase, sitemap e robots.\nNEXT_PUBLIC_SITE_URL=\n`;
}

export function editGitignore(source) {
  return replaceExact(source, ".env*", ".env*\n!.env.example");
}

export function editGlobalsCss(source) {
  return replaceExact(
    source,
    '@import "shadcn/tailwind.css";',
    '@import "shadcn/tailwind.css";\n@import "./tokens.css";',
  );
}
