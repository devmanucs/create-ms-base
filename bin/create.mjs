#!/usr/bin/env node
import { fileURLToPath } from "node:url";

import * as prompts from "@clack/prompts";

import { MIN_NODE_VERSION } from "../src/core/dependencies.mjs";
import { buildPlan } from "../src/core/plan.mjs";
import { createProjectSpec } from "../src/core/project-spec.mjs";
import { QUESTIONS } from "../src/core/questions.mjs";
import { runStep } from "../src/runner/run-step.mjs";

async function ask() {
  const answers = {};

  for (const question of QUESTIONS) {
    const initialValue = question.initial?.(answers);
    const answer =
      question.kind === "text"
        ? await prompts.text({ message: question.message, validate: question.validate })
        : await prompts.select({
            message: question.message,
            options: question.options,
            initialValue,
          });

    if (prompts.isCancel(answer)) {
      prompts.cancel("Criação cancelada.");
      process.exit(1);
    }

    answers[question.id] = answer;
  }

  return answers;
}

prompts.intro("create-ms-base");

const [major, minor] = process.versions.node.split(".").map(Number);
const [minMajor, minMinor] = MIN_NODE_VERSION;

if (major < minMajor || (major === minMajor && minor < minMinor)) {
  prompts.cancel(
    `É preciso Node ${minMajor}.${minMinor} ou mais recente; este terminal usa ${process.version}.`,
  );
  process.exit(1);
}

const spec = createProjectSpec(await ask());
const shadcnBin = fileURLToPath(import.meta.resolve("shadcn"));

for (const step of buildPlan(spec, { shadcnBin, cwd: process.cwd() })) {
  prompts.log.step(step.title);

  try {
    runStep(step);
  } catch (error) {
    prompts.cancel(`Falhou em "${step.title}": ${error.message}`);
    process.exit(1);
  }
}

prompts.outro(`Projeto ${spec.name} criado.`);
