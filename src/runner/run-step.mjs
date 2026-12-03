import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stripVTControlCharacters } from "node:util";

import { NETWORK_ENV } from "../core/package-manager.mjs";

const OUTPUT_TAIL = 30;

// Quadros de spinner de CLIs filhas (clack, ora): uma linha por quadro, sem informação.
const SPINNER_FRAME = /^[\s│|]*[◒◐◓◑⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]\s/;

export class CommandError extends Error {
  constructor(message, output) {
    super(message);
    this.output = output;
  }
}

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

let logFile;

// Arquivo que recebe a saída completa de todos os comandos, para diagnosticar uma falha.
export function setLogFile(file) {
  logFile = file;
}

const appendLog = (text) => logFile && fs.appendFileSync(logFile, text);

// A saída fica guardada e só aparece se o comando falhar.
function runCommand({ command, args, cwd, env }) {
  appendLog(`\n$ ${command} ${args.join(" ")}\n  (em ${cwd})\n`);

  // No Windows, pnpm/bun/yarn/npx são .cmd e só rodam via shell, que recebe a linha inteira.
  const viaShell = process.platform === "win32" && command !== process.execPath;
  // Sem stdin: um comando que parar numa pergunta falha na hora em vez de travar.
  const options = {
    cwd,
    env: { ...process.env, ...NETWORK_ENV, ...env },
    stdio: ["ignore", "pipe", "pipe"],
  };
  const child = viaShell
    ? spawn([command, ...args].join(" "), { ...options, shell: true })
    : spawn(command, args, options);
  const lines = [];
  const collect = (chunk) => {
    appendLog(chunk);
    lines.push(
      ...stripVTControlCharacters(chunk.toString())
        .split(/\r?\n/)
        .filter((line) => line.trim() && !SPINNER_FRAME.test(line)),
    );
    lines.splice(0, Math.max(0, lines.length - OUTPUT_TAIL));
  };

  child.stdout.on("data", collect);
  child.stderr.on("data", collect);

  return new Promise((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code, signal) => {
      const status = signal ? `foi interrompido (${signal})` : `terminou com código ${code}`;

      appendLog(`  → ${status}\n`);

      if (code === 0) resolve();
      else reject(new CommandError(`${command} ${args.join(" ")} ${status}`, lines));
    });
  });
}

// Com `continueOnError`, uma falha não interrompe as demais e volta na lista `failures`.
async function runCommands({ commands, continueOnError = false, onProgress }) {
  const failures = [];

  for (const [index, command] of commands.entries()) {
    onProgress?.(`${index + 1}/${commands.length} · ${command.label}`);

    try {
      await runCommand(command);
    } catch (error) {
      if (!continueOnError) throw error;
      failures.push({
        label: command.label,
        commandLine: [command.command, ...command.args].join(" "),
      });
    }
  }

  return { failures };
}

function runFs({ projectDir, mkdirs = [], moves = [], removals = [] }) {
  for (const dir of mkdirs) {
    fs.mkdirSync(path.join(projectDir, dir), { recursive: true });
  }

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
async function runRegistry({ projectDir, shadcnBin, item }) {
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
    await runCommand({
      command: process.execPath,
      args: [shadcnBin, "add", `./.ms-registry/${item}.json`, "--yes"],
      cwd: projectDir,
    });
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

function runWrite({ projectDir, files }) {
  for (const { file, content } of files) {
    fs.writeFileSync(path.join(projectDir, file), content);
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
  commands: runCommands,
  fs: runFs,
  template: runTemplate,
  registry: runRegistry,
  write: runWrite,
  edit: runEdit,
};

export async function runStep(step, { onProgress } = {}) {
  return RUNNERS[step.kind]({ ...step, onProgress });
}
