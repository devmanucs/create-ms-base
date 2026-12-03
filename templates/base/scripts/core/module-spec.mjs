import { toKebab, toPascal, toUpperSnake } from "./names.mjs";

const required = (value) => (value ? undefined : "Campo obrigatório.");

export const QUESTIONS = [
  {
    id: "name",
    message: "Nome do módulo, em kebab-case (ex.: orders)",
    validate: (value) =>
      /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(value)
        ? undefined
        : "Use letras minúsculas, números e hífen, começando por letra.",
  },
  { id: "label", message: "Rótulo exibido (ex.: Pedidos)", validate: required },
  { id: "description", message: "Descrição curta (opcional)", initial: () => "" },
  {
    id: "route",
    message: "Rota",
    initial: ({ name }) => `/${name}`,
    // A barra inicial é opcional: o Git Bash troca "/pedidos" por um caminho do Windows.
    normalize: (value) => `/${value.replace(/^\/+/, "")}`,
    validate: (value) =>
      /^(\/[a-z0-9-]+)+$/.test(value)
        ? undefined
        : "Use letras minúsculas, números, hífen e / entre os trechos (ex.: /pedidos).",
  },
  {
    id: "entity",
    message: "Entidade da tabela, em PascalCase (ex.: Order)",
    onlyFor: "dash",
    initial: ({ name }) => toPascal(name),
    validate: (value) =>
      /^[A-Z][A-Za-z0-9]*$/.test(value) ? undefined : "Use PascalCase (ex.: Order).",
  },
];

export function questionsFor(projectType) {
  return QUESTIONS.filter((question) => !question.onlyFor || question.onlyFor === projectType);
}

export function createModuleSpec(answers, projectType) {
  for (const question of questionsFor(projectType)) {
    const error = question.validate?.(answers[question.id]);

    if (error) {
      throw new Error(`${question.message}: ${error}`);
    }
  }

  return {
    ...answers,
    projectType,
    constName: `${toUpperSnake(answers.name)}_MODULE`,
    componentPrefix: toPascal(answers.name),
    ...(answers.entity && { entityFile: toKebab(answers.entity) }),
  };
}
