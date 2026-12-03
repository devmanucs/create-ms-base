import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { createInterface } from "node:readline/promises";

import { buildFilePlan } from "./core/file-plan.mjs";
import { createModuleSpec, questionsFor } from "./core/module-spec.mjs";
import { parseArgs } from "./core/parse-args.mjs";
import { PROJECT_TYPE } from "./core/project.mjs";
import { addNavigationItem, registerModule } from "./core/register.mjs";

const HELP = `Uso: generate:module [opções]

  --name=orders          nome do módulo (kebab-case)
  --label=Pedidos        rótulo exibido
  --description=...      descrição curta
  --route=pedidos        rota (a barra inicial é opcional)
  --entity=Order         entidade da tabela (só no dash)
  --dry-run              mostra o plano sem escrever
  --force                sobrescreve arquivos existentes
`;

async function ask(presets) {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const answers = {};

  try {
    for (const question of questionsFor(PROJECT_TYPE)) {
      const initial = question.initial?.(answers);

      while (!(question.id in answers)) {
        const typed =
          presets[question.id] ??
          (await terminal.question(`${question.message}${initial ? ` [${initial}]` : ""}: `)).trim();
        const raw = typed || initial || "";
        const value = question.normalize ? question.normalize(raw) : raw;
        const error = question.validate?.(value);

        if (error && question.id in presets) throw new Error(`--${question.id}: ${error}`);
        if (error) console.log(`  ${error}`);
        else answers[question.id] = value;
      }
    }
  } finally {
    terminal.close();
  }

  return answers;
}

function edit(file, transform, spec) {
  const source = fs.readFileSync(file, "utf8");
  const result = transform(source, spec);

  if (result !== source) fs.writeFileSync(file, result);

  return file;
}

const { flags, presets } = parseArgs(process.argv.slice(2));

if (flags.help) {
  console.log(HELP);
  process.exit(0);
}

const spec = createModuleSpec(await ask(presets), PROJECT_TYPE);
const plan = buildFilePlan(spec);

if (flags.dryRun) {
  for (const file of plan) console.log(`criaria  ${file.path}`);
  process.exit(0);
}

const touched = [];

for (const file of plan) {
  if (fs.existsSync(file.path) && !flags.force) {
    console.log(`mantido  ${file.path} (use --force para sobrescrever)`);
    continue;
  }

  fs.mkdirSync(path.dirname(file.path), { recursive: true });
  fs.writeFileSync(file.path, file.content);
  touched.push(file.path);
  console.log(`criado   ${file.path}`);
}

touched.push(edit("src/config/app-modules.ts", registerModule, spec));

if (PROJECT_TYPE === "dash") {
  touched.push(edit("src/config/navigation.ts", addNavigationItem, spec));
}

// Resolução do Node: num monorepo o Biome pode estar no node_modules da raiz.
const biome = createRequire(path.resolve("package.json")).resolve("@biomejs/biome/bin/biome");

spawnSync(process.execPath, [biome, "format", "--write", ...touched], { stdio: "inherit" });
