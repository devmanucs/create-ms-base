<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# __PROJECT_NAME__

Projeto criado com `create-ms-base`. Estas regras valem para qualquer pessoa ou agente que escreva código aqui. Leia o arquivo de `docs/rules/` do assunto antes de editar.

| Assunto | Regras |
| --- | --- |
| Camadas, pastas, rotas, features, módulos e feature flags | [docs/rules/architecture.md](docs/rules/architecture.md) |
| Dados remotos, `useCrud` e query keys | [docs/rules/data.md](docs/rules/data.md) |
| Hooks globais e quando criar um | [docs/rules/hooks.md](docs/rules/hooks.md) |
| Formulários | [docs/rules/forms.md](docs/rules/forms.md) |
| Design System, tokens, ícones, acessibilidade e estados | [docs/rules/ui.md](docs/rules/ui.md) |
| Nomenclatura, TypeScript, comentários e dependências | [docs/rules/code-style.md](docs/rules/code-style.md) |
| Direção visual e tokens | [docs/design.md](docs/design.md) |

## Stack

Next.js (App Router) · React · TypeScript strict · Tailwind CSS 4 · shadcn/ui sobre Base UI · TanStack Query e Table · React Hook Form + Zod · axios · nuqs · date-fns · Motion · Sonner · Biome (formatação) · ESLint (fronteiras)__TEST_STACK__.

## Regras que valem sempre

- `src/app` só roteia: cada `page.tsx` renderiza a `<Nome>Feature` de `src/features/<nome>/feature.tsx`.
- Feature com rota tem `module.ts` (`AppModuleConfig`) registrado em `src/config/app-modules.ts`. Links usam as rotas do módulo, nunca string solta.
- Módulo novo nasce com `__RUN__ generate:module`, não copiando uma feature existente.
- Feature não importa outra feature. Código transversal vai para `core`, `hooks` ou `components/ds`.
- Componente visual: primeiro `@/components/ui` (shadcn), depois `@ds/*`, depois a própria feature. Não edite `components/ui` à mão.
- Dado remoto passa por `@/hooks/use-crud`. Tela não chama `fetch` nem axios.
- Sem `any`, sem `useEffect` para derivar estado ou buscar dado, sem cor crua do Tailwind, sem barrel `index.ts`.
- Identificadores em inglês. Comentários, textos de interface e mensagens de erro em português.
- Rode `__RUN__ check` antes de dar uma tarefa por concluída.

O ESLint garante as fronteiras entre camadas, o uso de axios e a restrição de `useEffect`. Estas regras cobrem o que o lint não consegue verificar.

## Skills

As skills ficam em `.agents/skills` e `.claude/skills`. A `ponytail` (código mínimo) vale com duas exceções neste projeto: **não crie teste por conta própria** e **não deixe comentário `shortcut:`** nem qualquer comentário sobre o que falta fazer. Pendência é relatada na conversa.
