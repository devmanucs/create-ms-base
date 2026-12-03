# create-ms-base

Cria um projeto Next.js com a arquitetura, o Design System, as libs e as rules para IA que uso como base.

## Uso

Requer Node 22.12 ou mais recente.

```bash
pnpm dlx github:devmanucs/create-ms-base
```

A CLI pergunta nome, tipo de projeto (dashboard, landing ou mínimo), gerenciador de pacotes (pnpm, bun ou yarn), se instala testes, estilo do shadcn, biblioteca de ícones, fonte e cor base. O projeto é criado numa pasta com o nome escolhido, dentro da pasta atual.

## Testar localmente

Na pasta onde o projeto deve ser criado:

```bash
node C:/caminho/para/frontend-base/bin/create.mjs
```

## Como funciona

```text
bin/create.mjs        perguntas → especificação → executa o plano
src/core/             funções puras: opções, perguntas, preset do shadcn, plano, transformações
src/runner/           executa cada passo do plano (comandos, disco, templates, edições)
templates/base/       arquivos copiados para todo projeto
templates/test/       configuração do Vitest, quando a resposta é sim
templates/seo/        metadata, robots, sitemap e imagem Open Graph, quando a resposta é sim
templates/dash/       rotas, navigation.ts e home com tabela de exemplo
templates/landing/    hero, Section, footer
registry/dash/        DS e layout do dashboard, instalados por `shadcn add` para os ícones
                      virarem os da biblioteca escolhida
```

1. `shadcn init` cria o projeto Next com o preset (estilo, ícones, fonte e cor base).
2. A estrutura vai para `src/` e o Prettier é trocado pelo Biome.
3. Os templates entram por cima, com `core/api`, `use-crud`, hooks globais, providers, tokens e as rules em `AGENTS.md` e `docs/rules/`.
4. As dependências são instaladas em versões exatas e o projeto é formatado.
5. As skills são instaladas com `npx skills add` em `.claude/skills` e `.agents/skills`, com o `skills-lock.json` para restaurar depois (`npx skills install`).

## No projeto gerado

```bash
<gerenciador> generate:module
<gerenciador> generate:module --name=orders --label=Pedidos --route=pedidos --entity=Order
```

Cria a feature com `module.ts`, a rota e o registro em `app-modules.ts`; no dash, também a tabela com mocks e o item na sidebar. `--dry-run` mostra o plano sem escrever.

Skills instaladas: code-review, grill-me, impeccable, design-taste-frontend, ui-ux-pro-max, security-audit, find-skills, skill-creator, agent-browser, caveman e ponytail.
