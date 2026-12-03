import path from "node:path";

import {
  BASE_DEPENDENCIES,
  BASE_DEV_DEPENDENCIES,
  BASE_UI_COMPONENTS,
  DASH_DEV_DEPENDENCIES,
  DASH_UI_COMPONENTS,
  SKILLS,
  SKILLS_CLI,
  SKILLS_CLONE_TIMEOUT_MS,
  TEST_DEV_DEPENDENCIES,
} from "./dependencies.mjs";
import {
  editPnpmWorkspace,
  editWebPackageJson,
  editWebTsconfig,
  ROOT_GITIGNORE,
  rootPackageJson,
} from "./monorepo.mjs";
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

export function buildPlan(spec, { shadcnBin, cwd, packageManagerVersion }) {
  const rootDir = path.join(cwd, spec.name);
  const projectDir = spec.isMonorepo ? path.join(rootDir, "apps", "web") : rootDir;
  const isDash = spec.projectType === "dash";
  const node = (args) => ({ command: process.execPath, args, cwd: projectDir });
  const pm = (args) => ({ command: spec.packageManager, args, cwd: projectDir });

  return [
    ...when(spec.isMonorepo, [
      {
        kind: "fs",
        title: "Criando a pasta do monorepo",
        estimate: 1,
        projectDir: rootDir,
        mkdirs: ["apps"],
      },
    ]),
    {
      kind: "command",
      title: "Criando o projeto Next com o preset do shadcn",
      estimate: 150,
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
        spec.isMonorepo ? "web" : spec.name,
        "--cwd",
        spec.isMonorepo ? path.join(rootDir, "apps") : cwd,
        "--no-monorepo",
        "--yes",
      ],
      env: { npm_config_user_agent: userAgentFor(spec.packageManager, packageManagerVersion) },
    },
    {
      kind: "fs",
      title: "Reorganizando em src/",
      estimate: 1,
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
      estimate: 1,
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
      estimate: 15,
      ...pm(addArgs(spec.packageManager, BASE_DEPENDENCIES)),
    },
    {
      kind: "command",
      title: "Instalando dependências de desenvolvimento",
      estimate: 15,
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
      estimate: 20,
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
        estimate: 10,
        projectDir,
        shadcnBin,
        item: "dash",
      },
    ]),
    {
      kind: "template",
      title: "Aplicando os templates",
      estimate: 1,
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
      estimate: 1,
      projectDir,
      moves: [],
      removals: when(isDash, ["src/app/page.tsx"]),
    },
    ...when(spec.withSeo, [
      {
        kind: "edit",
        title: "Adicionando variáveis de SEO",
        estimate: 1,
        projectDir,
        edits: [{ file: ".env.example", text: editEnvExample }],
      },
    ]),
    ...when(spec.isMonorepo, monorepoSteps(spec, { rootDir, projectDir, packageManagerVersion })),
    // Depois da conversão: ela reescreve package.json e tsconfig.json do app.
    {
      kind: "command",
      title: "Formatando com Biome",
      estimate: 3,
      ...pm(["run", "format"]),
    },
    {
      kind: "commands",
      title: "Instalando skills",
      estimate: 240,
      // O projeto já está pronto aqui: uma skill que falha não deve derrubar as outras.
      continueOnError: true,
      // --copy: symlink no Windows costuma exigir permissão de administrador.
      commands: SKILLS.map(({ source, skills }) => ({
        label: skills.join(", "),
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
        cwd: rootDir,
        // Há repositórios de skills com ~100 MB; os 300 s padrão do CLI não bastam em rede lenta.
        env: { SKILLS_CLONE_TIMEOUT_MS: String(SKILLS_CLONE_TIMEOUT_MS) },
      })),
    },
  ];
}

// O app nasce sozinho em apps/web e só depois vira workspace: o create-next-app instala diferente
// quando encontra um workspace acima dele.
function monorepoSteps(spec, { rootDir, projectDir, packageManagerVersion }) {
  const isPnpm = spec.packageManager === "pnpm";

  return [
    {
      kind: "fs",
      title: "Convertendo o app em workspace",
      estimate: 150,
      projectDir,
      moves: when(isPnpm, [["pnpm-workspace.yaml", "../../pnpm-workspace.yaml"]]),
      removals: ["node_modules", ".git", "pnpm-lock.yaml", "bun.lock", "yarn.lock"],
    },
    {
      kind: "template",
      title: "Criando a raiz do monorepo",
      estimate: 1,
      projectDir: rootDir,
      templates: ["monorepo"],
      variables: { PROJECT_NAME: spec.name, RUN: RUN_COMMANDS[spec.packageManager] },
    },
    {
      kind: "write",
      title: "Configurando os workspaces",
      estimate: 1,
      projectDir: rootDir,
      files: [
        {
          file: "package.json",
          content: `${JSON.stringify(rootPackageJson(spec, packageManagerVersion), null, 2)}\n`,
        },
        { file: ".gitignore", content: ROOT_GITIGNORE },
      ],
    },
    {
      kind: "edit",
      title: "Ligando o app aos pacotes",
      estimate: 1,
      projectDir: rootDir,
      edits: [
        { file: "apps/web/package.json", json: (pkg) => editWebPackageJson(pkg, spec) },
        { file: "apps/web/tsconfig.json", json: editWebTsconfig },
        ...when(isPnpm, [{ file: "pnpm-workspace.yaml", text: editPnpmWorkspace }]),
      ],
    },
    {
      kind: "command",
      title: "Instalando o monorepo",
      estimate: 60,
      command: spec.packageManager,
      args: ["install"],
      cwd: rootDir,
    },
    {
      kind: "command",
      title: "Iniciando o repositório git",
      estimate: 1,
      command: "git",
      args: ["init", "--quiet"],
      cwd: rootDir,
    },
  ];
}
