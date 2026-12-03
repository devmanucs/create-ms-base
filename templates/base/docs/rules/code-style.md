# Estilo de código

## Nomenclatura

- Identificadores em inglês: arquivos, pastas, componentes, hooks, props, variáveis, tipos e tokens.
- Pastas e arquivos em `kebab-case`. Componentes, tipos e enums em `PascalCase`.
- Entrada de feature: `<Nome>Feature` em `feature.tsx`.
- Hooks com `use`; callbacks em props com `on`; handlers internos com `handle`.
- Booleanos com `is`, `has`, `can` ou `should`.
- Constantes de módulo em `UPPER_SNAKE_CASE`.
- Arquivos de rota do Next (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`) com o nome que o framework exige.

## TypeScript

- Sem `any`. Tipo desconhecido é `unknown` com verificação.
- `import type` para import só de tipo.
- Tipos de formulário e payload derivados do schema Zod.

## Comentários

Comente pouco: só quando o código não se explica.

- No máximo 2 linhas, em português, sobre o que o código faz ou um motivo não óbvio.
- Proibido: comentário sobre a mudança feita ("adicionado", "corrigido", "agora usa X"), sobre pendência (`TODO`, `FIXME`, `shortcut:`, "melhorar depois"), justificativa de escolha de design, ou repetição do código.
- Sem JSDoc em função cujo nome e tipos já dizem tudo.

## Código mínimo

- A menor mudança que resolve a tarefa inteira. Sem opção, configuração ou abstração que ninguém pediu.
- Sem tratamento de caso que o contrato não permite.
- Não altere layout, espaçamento ou visual fora do pedido.

## Dependências e verificação

- Versões diretas exatas no `package.json`.
- Só entra dependência que é usada imediatamente.
- Teste só quando for pedido. Teste fica ao lado do que testa e usa os globais `describe`/`it`/`expect`, sem importar o runner.
- Antes de concluir: `check` (formatação, lint, tipos e, se o projeto tiver, testes) e `build`.
