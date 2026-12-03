# __PROJECT_NAME__

Monorepo criado com `create-ms-base`, com Turborepo e workspaces.

| Pasta | Pacote | Conteúdo |
| --- | --- | --- |
| `apps/web` | `@__PROJECT_NAME__/web` | App Next.js. Suas regras estão em [apps/web/AGENTS.md](apps/web/AGENTS.md). |
| `packages/config` | `@__PROJECT_NAME__/config` | `tsconfig.base.json` estendido pelos apps. |
| `packages/types` | `@__PROJECT_NAME__/types` | Tipos e contratos compartilhados entre apps. |

## Regras

- Antes de editar um app, leia o `AGENTS.md` dele.
- Código usado por um único app fica no app. Só vai para `packages/` o que mais de um app consome.
- Pacote do workspace é importado pelo nome (`@__PROJECT_NAME__/types/...`), nunca por caminho relativo entre pastas.
- Sem barrel `index.ts`: cada pacote expõe arquivos por `exports` no `package.json`.
- Dependência é instalada no pacote que a usa, não na raiz. A raiz só tem as ferramentas do monorepo.

## Comandos

Na raiz, o Turborepo roda a tarefa em todos os pacotes que a declaram:

```bash
__RUN__ dev
__RUN__ build
__RUN__ check
```

O gerador de módulo roda dentro do app: `cd apps/web` e `__RUN__ generate:module`.

## Skills

Ficam em `.agents/skills` e `.claude/skills`, na raiz. Valem as ressalvas descritas em [apps/web/AGENTS.md](apps/web/AGENTS.md#skills).
