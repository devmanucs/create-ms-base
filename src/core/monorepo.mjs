import { replaceExact } from "./transforms.mjs";

export const TURBO_VERSION = "2.11.13";

export const workspaceName = (spec, pkg) => `@${spec.name}/${pkg}`;

// O Turborepo exige `packageManager` com a versão exata para resolver os workspaces.
export function rootPackageJson(spec, packageManagerVersion) {
  return {
    name: spec.name,
    private: true,
    packageManager: `${spec.packageManager}@${packageManagerVersion}`,
    scripts: {
      dev: "turbo run dev",
      build: "turbo run build",
      check: "turbo run check",
      lint: "turbo run lint",
      typecheck: "turbo run typecheck",
      ...(spec.withTests && { test: "turbo run test" }),
    },
    devDependencies: { turbo: TURBO_VERSION },
    // O pnpm declara os workspaces no pnpm-workspace.yaml.
    ...(spec.packageManager !== "pnpm" && { workspaces: ["apps/*", "packages/*"] }),
  };
}

export const ROOT_GITIGNORE = `node_modules
.turbo
.next/
out/
build
coverage
.DS_Store
*.pem
*.tsbuildinfo
.env*
!.env.example
`;

// O create-next-app gera o arquivo no app só com `allowBuilds`; ele sobe para a raiz com os workspaces.
export function editPnpmWorkspace(source) {
  return replaceExact(source, "packages: []", "packages:\n  - apps/*\n  - packages/*");
}

export function editWebPackageJson(pkg, spec) {
  return { ...pkg, name: workspaceName(spec, "web") };
}

// Caminho relativo: pelo nome do pacote o bun no Windows não resolve o `extends`.
export function editWebTsconfig(tsconfig) {
  return { extends: "../../packages/config/tsconfig.base.json", ...tsconfig };
}
