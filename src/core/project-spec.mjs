import { toPresetCode } from "./preset.mjs";

// Regras de nome de pacote do npm, as mesmas que o create-next-app exige.
export function validateProjectName(name = "") {
  if (!name) return "Informe o nome do projeto.";
  if (name.length > 214) return "Use no máximo 214 caracteres.";
  if (/^[._]/.test(name)) return "O nome não pode começar com ponto ou sublinhado.";
  if (!/^[a-z0-9][a-z0-9._~-]*$/.test(name)) {
    return "Use só letras minúsculas, números, hífen, ponto, sublinhado ou til, sem espaços.";
  }
}

export function createProjectSpec(answers) {
  return {
    ...answers,
    withTests: answers.test === "yes",
    withSeo: answers.seo === "yes",
    isMonorepo: answers.structure === "monorepo",
    presetCode: toPresetCode(answers),
  };
}
