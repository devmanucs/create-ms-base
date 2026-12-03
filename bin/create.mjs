#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { styleText } from "node:util";

import * as prompts from "@clack/prompts";

import { MIN_NODE_VERSION } from "../src/core/dependencies.mjs";
import { buildFontPreviewHtml } from "../src/core/font-preview.mjs";
import { FONTS, STYLE_DEFAULTS } from "../src/core/options.mjs";
import { RUN_COMMANDS } from "../src/core/package-manager.mjs";
import { buildPlan } from "../src/core/plan.mjs";
import { presetPreviewUrl } from "../src/core/previews.mjs";
import { formatDuration, formatRemaining, remainingMs } from "../src/core/progress.mjs";
import { createProjectSpec } from "../src/core/project-spec.mjs";
import { QUESTIONS } from "../src/core/questions.mjs";
import { packageManagerVersion as packageManagerVersionOf } from "../src/runner/detect.mjs";
import { openUrl } from "../src/runner/open-url.mjs";
import { CommandError, runStep, setLogFile } from "../src/runner/run-step.mjs";

const dim = (text) => styleText("dim", text);

function exitIfCancelled(value) {
  if (prompts.isCancel(value)) {
    prompts.cancel("Criação cancelada.");
    process.exit(1);
  }

  return value;
}

const FONT_PREVIEW = Symbol("font-preview");

function openFontPreview(answers) {
  const file = path.join(os.tmpdir(), "create-ms-base-fontes.html");

  fs.writeFileSync(
    file,
    buildFontPreviewHtml(FONTS, { highlight: STYLE_DEFAULTS[answers.style].font }),
  );
  openUrl(pathToFileURL(file).href);
}

// Na pergunta da fonte, a primeira opção abre a prévia e a pergunta volta em seguida.
async function askSelect(question, answers) {
  const options = question.fontPreview
    ? [
        {
          value: FONT_PREVIEW,
          label: "Ver todas as fontes no navegador",
          hint: "abre uma página com cada fonte desenhada de verdade",
        },
        ...question.options,
      ]
    : question.options;

  for (;;) {
    const value = exitIfCancelled(
      await prompts.select({
        message: question.message,
        options,
        initialValue: question.initial?.(answers),
      }),
    );

    if (value !== FONT_PREVIEW) return value;

    openFontPreview(answers);
  }
}

async function ask() {
  const answers = {};

  for (const question of QUESTIONS) {
    answers[question.id] =
      question.kind === "text"
        ? exitIfCancelled(
            await prompts.text({ message: question.message, validate: question.validate }),
          )
        : await askSelect(question, answers);
  }

  return answers;
}

function summarize(answers) {
  return QUESTIONS.map((question) => {
    const value = answers[question.id];
    const label = question.options?.find((option) => option.value === value)?.label ?? value;

    return `${dim(`${question.message}:`)} ${label}`;
  }).join("\n");
}

const LOG_FILE = path.join(os.tmpdir(), `create-ms-base-${Date.now()}.log`);

async function run(steps) {
  const startedAt = Date.now();
  const failures = [];

  setLogFile(LOG_FILE);

  for (const [index, step] of steps.entries()) {
    const spinner = prompts.spinner();
    const stepStartedAt = Date.now();
    let detail = "";

    const render = () => {
      const elapsed = Date.now() - stepStartedAt;
      const counter = dim(`[${index + 1}/${steps.length}]`);
      const timing = dim(
        `${formatDuration(elapsed)} · faltam ${formatRemaining(remainingMs(steps, index, elapsed))}`,
      );

      return `${counter} ${step.title}${detail ? dim(` (${detail})`) : ""}  ${timing}`;
    };

    spinner.start(render());
    const timer = setInterval(() => spinner.message(render()), 1000);

    try {
      const result = await runStep(step, {
        onProgress: (message) => {
          detail = message;
          spinner.message(render());
        },
      });
      const duration = dim(formatDuration(Date.now() - stepStartedAt));

      if (result?.failures?.length) {
        failures.push(...result.failures);
        spinner.cancel(`${step.title} com falhas ${duration}`);
      } else {
        spinner.stop(`${step.title} ${duration}`);
      }
    } catch (error) {
      spinner.error(`${step.title} falhou`);

      if (error instanceof CommandError && error.output.length > 0) {
        prompts.log.message(dim(error.output.join("\n")));
      }

      prompts.log.error(`${error.message}\n\nLog completo de todos os comandos: ${LOG_FILE}`);
      prompts.cancel("Criação interrompida.");
      process.exit(1);
    } finally {
      clearInterval(timer);
    }
  }

  return { totalMs: Date.now() - startedAt, failures };
}

prompts.intro(styleText(["bgCyan", "black"], " create-ms-base "));

const [major, minor] = process.versions.node.split(".").map(Number);
const [minMajor, minMinor] = MIN_NODE_VERSION;

if (major < minMajor || (major === minMajor && minor < minMinor)) {
  prompts.cancel(
    `É preciso Node ${minMajor}.${minMinor} ou mais recente; este terminal usa ${process.version}.`,
  );
  process.exit(1);
}

const answers = await ask();
const spec = createProjectSpec(answers);
const previewUrl = presetPreviewUrl(spec.presetCode);

prompts.note(`${summarize(answers)}\n\n${dim("Prévia do visual:")} ${previewUrl}`, "Resumo");

for (;;) {
  const choice = exitIfCancelled(
    await prompts.select({
      message: "Tudo certo?",
      options: [
        { value: "create", label: "Criar o projeto" },
        {
          value: "preview",
          label: "Ver o visual no navegador",
          hint: "estilo, ícones, fonte e cor escolhidos, em ui.shadcn.com",
        },
        { value: "cancel", label: "Cancelar" },
      ],
    }),
  );

  if (choice === "create") break;

  if (choice === "cancel") {
    prompts.cancel("Criação cancelada.");
    process.exit(1);
  }

  openUrl(previewUrl);
}
let packageManagerVersion;

try {
  packageManagerVersion = packageManagerVersionOf(spec.packageManager);
} catch (error) {
  prompts.cancel(error.message);
  process.exit(1);
}

const shadcnBin = fileURLToPath(import.meta.resolve("shadcn"));
const steps = buildPlan(spec, { shadcnBin, cwd: process.cwd(), packageManagerVersion });
const { totalMs, failures } = await run(steps);
const runCommand = RUN_COMMANDS[spec.packageManager];

if (failures.length > 0) {
  prompts.log.warn(
    [
      `Não foi possível instalar: ${failures.map((failure) => failure.label).join(", ")}.`,
      "O projeto está pronto. Para tentar de novo, na pasta do projeto:",
      "",
      ...failures.map((failure) => failure.commandLine),
      "",
      `Log completo: ${LOG_FILE}`,
    ].join("\n"),
  );
}

prompts.box(
  [
    `${dim("Pasta:")} ${path.join(process.cwd(), spec.name)}`,
    "",
    `cd ${spec.name}`,
    `${runCommand} dev`,
    spec.isMonorepo
      ? `cd apps/web && ${runCommand} generate:module`
      : `${runCommand} generate:module`,
  ].join("\n"),
  ` Pronto em ${formatDuration(totalMs)} `,
);

// Sem falha, o log não tem utilidade; com skills que falharam, ele fica para consulta.
if (failures.length === 0) fs.rmSync(LOG_FILE, { force: true });

prompts.outro(`Projeto ${spec.name} criado.`);
