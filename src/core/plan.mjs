import path from "node:path";

import {
  BASE_DEPENDENCIES,
  BASE_DEV_DEPENDENCIES,
  BASE_UI_COMPONENTS,
  DASH_DEV_DEPENDENCIES,
  DASH_UI_COMPONENTS,
  SKILLS,
  SKILLS_CLI,
  TEST_DEV_DEPENDENCIES,
} from "./dependencies.mjs";
import { addArgs, RUN_COMMANDS, userAgentFor } from "./package-manager.mjs";
import {
  editComponentsJson,
  editEnvExample,
  editGitignore,
  editGlobalsCss,
  editPackageJson,
  editRootLayout,
  editTsconfig,
} from "./transforms.mjs";

const when = (condition, items) => (condition ? items : []);

export function buildPlan(spec, { shadcnBin, cwd }) {
  const projectDir = path.join(cwd, spec.name);
  const isDash = spec.projectType === "dash";
  const node = (args) => ({ command: process.execPath, args, cwd: projectDir });
  const pm = (args) => ({ command: spec.packageManager, args, cwd: projectDir });

  return [
    {
      kind: "command",
      title: "Criando o projeto Next com o preset do shadcn",
      command: process.execPath,
      args: [
        shadcnBin,
        "init",
        "--template",
        "next",
        "--base",
        "base",
        "--preset",
        spec.presetCode,
        "--name",
        spec.name,
        "--cwd",
        cwd,
        "--no-monorepo",
        "--yes",
      ],
      env: { npm_config_user_agent: userAgentFor(spec.packageManager) },
    },
    {
      kind: "fs",
      title: "Reorganizando em src/",
      projectDir,
      moves: [
        ["app", "src/app"],
        ["components/ui", "src/components/ui"],
        ["lib/utils.ts", "src/core/utils/cn.ts"],
        ["src/app/globals.css", "src/themes/globals.css"],
      ],
      removals: ["components", "lib", "hooks", ".prettierrc", ".prettierignore", "AGENTS.md"],
    },
    {
      kind: "edit",
      title: "Ajustando configurações",
      projectDir,
      edits: [
        { file: "package.json", json: (pkg) => editPackageJson(pkg, spec) },
        { file: "components.json", json: editComponentsJson },
        { file: "tsconfig.json", json: editTsconfig },
        { file: "src/app/layout.tsx", text: (source) => editRootLayout(source, spec) },
        { file: "src/themes/globals.css", text: editGlobalsCss },
        { file: ".gitignore", text: editGitignore },
      ],
    },
    {
      kind: "command",
      title: "Instalando dependências",
      ...pm(addArgs(spec.packageManager, BASE_DEPENDENCIES)),
    },
    {
      kind: "command",
      title: "Instalando dependências de desenvolvimento",
      ...pm(
        addArgs(
          spec.packageManager,
          [
            ...BASE_DEV_DEPENDENCIES,
            ...when(spec.withTests, TEST_DEV_DEPENDENCIES),
            ...when(isDash, DASH_DEV_DEPENDENCIES),
          ],
          { dev: true },
        ),
      ),
    },
    {
      kind: "command",
      title: "Adicionando componentes do shadcn",
      // --overwrite: o button do init volta na mesma versão; sem ele o shadcn pergunta e trava.
      ...node([
        shadcnBin,
        "add",
        ...BASE_UI_COMPONENTS,
        ...when(isDash, DASH_UI_COMPONENTS),
        "--yes",
        "--overwrite",
        "--cwd",
        projectDir,
      ]),
    },
    ...when(isDash, [
      {
        kind: "registry",
        title: "Adicionando o Design System do dashboard",
        projectDir,
        shadcnBin,
        item: "dash",
      },
    ]),
    {
      kind: "template",
      title: "Aplicando os templates",
      projectDir,
      templates: [
        "base",
        ...when(spec.withTests, ["test"]),
        ...when(spec.withSeo, ["seo"]),
        ...when(spec.projectType !== "minimal", [spec.projectType]),
      ],
      variables: {
        PROJECT_NAME: spec.name,
        PROJECT_TYPE: spec.projectType,
        RUN: RUN_COMMANDS[spec.packageManager],
        TEST_STACK: spec.withTests ? " · Vitest" : "",
      },
    },
    {
      kind: "fs",
      title: "Ajustando rotas",
      projectDir,
      moves: [],
      removals: when(isDash, ["src/app/page.tsx"]),
    },
    ...when(spec.withSeo, [
      {
        kind: "edit",
        title: "Adicionando variáveis de SEO",
        projectDir,
        edits: [{ file: ".env.example", text: editEnvExample }],
      },
    ]),
    {
      kind: "command",
      title: "Formatando com Biome",
      ...node(["node_modules/@biomejs/biome/bin/biome", "format", "--write", "."]),
    },
    // --copy: symlink no Windows costuma exigir permissão de administrador.
    ...SKILLS.map(({ source, skills }) => ({
      kind: "command",
      title: `Instalando skills: ${skills.join(", ")}`,
      command: "npx",
      args: [
        "-y",
        SKILLS_CLI,
        "add",
        source,
        "--skill",
        ...skills,
        "--agent",
        "claude-code",
        "universal",
        "--yes",
        "--copy",
      ],
      cwd: projectDir,
    })),
  ];
}
