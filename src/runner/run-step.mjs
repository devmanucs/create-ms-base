import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TEMPLATES_DIR = fileURLToPath(new URL("../../templates/", import.meta.url));
const REGISTRY_DIR = fileURLToPath(new URL("../../registry/", import.meta.url));

// Caminhos relativos com "/", como o projeto e o shadcn esperam.
function listFiles(dir) {
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path.relative(dir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"),
    );
}

function runCommand({ command, args, cwd, env }) {
  const { status } = spawnSync(command, args, {
    cwd,
    env: { ...process.env, ...env },
    stdio: "inherit",
    // No Windows, pnpm/bun/yarn são .cmd e só rodam via shell.
    shell: process.platform === "win32" && command !== process.execPath,
  });

  if (status !== 0) {
    throw new Error(`Comando terminou com código ${status}: ${command} ${args.join(" ")}`);
  }
}

function runFs({ projectDir, moves, removals }) {
  for (const [from, to] of moves) {
    const target = path.join(projectDir, to);

    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.renameSync(path.join(projectDir, from), target);
  }

  for (const removal of removals) {
    fs.rmSync(path.join(projectDir, removal), { recursive: true, force: true });
  }
}

function fillVariables(content, variables) {
  return Object.entries(variables).reduce(
    (text, [key, value]) => text.replaceAll(`__${key}__`, value),
    content,
  );
}

function runTemplate({ projectDir, templates, variables }) {
  for (const template of templates) {
    const sourceDir = path.join(TEMPLATES_DIR, template);

    for (const file of listFiles(sourceDir)) {
      const target = path.join(projectDir, file);

      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(
        target,
        fillVariables(fs.readFileSync(path.join(sourceDir, file), "utf8"), variables),
      );
    }
  }
}

// Passa os arquivos pelo `shadcn add` para o IconPlaceholder virar a biblioteca de ícones escolhida.
function runRegistry({ projectDir, shadcnBin, item }) {
  const sourceDir = path.join(REGISTRY_DIR, item);
  const registryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item,
    type: "registry:component",
    files: listFiles(sourceDir).map((file) => ({
      path: file,
      type: "registry:component",
      target: file,
      content: fs.readFileSync(path.join(sourceDir, file), "utf8"),
    })),
  };
  const tempDir = path.join(projectDir, ".ms-registry");

  fs.mkdirSync(tempDir, { recursive: true });
  fs.writeFileSync(path.join(tempDir, `${item}.json`), JSON.stringify(registryItem));

  try {
    // Caminho relativo: no Windows o shadcn lê "C:/..." como URL.
    runCommand({
      command: process.execPath,
      args: [shadcnBin, "add", `./.ms-registry/${item}.json`, "--yes"],
      cwd: projectDir,
    });
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

function runEdit({ projectDir, edits }) {
  for (const { file, json, text } of edits) {
    const target = path.join(projectDir, file);
    const source = fs.readFileSync(target, "utf8");
    const result = json ? `${JSON.stringify(json(JSON.parse(source)), null, 2)}\n` : text(source);

    fs.writeFileSync(target, result);
  }
}

const RUNNERS = {
  command: runCommand,
  fs: runFs,
  template: runTemplate,
  registry: runRegistry,
  edit: runEdit,
};

export function runStep(step) {
  RUNNERS[step.kind](step);
}
