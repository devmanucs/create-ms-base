# Arquitetura

## Camadas

```text
app → feature → hooks/use-crud → core/api
feature → components/ds → components/ui → Base UI
```

| Pasta | Contém | Não contém |
| --- | --- | --- |
| `src/app` | Rotas, layouts, `loading.tsx`, `error.tsx` | Regra de negócio, markup de tela |
| `src/features/<nome>` | Tudo o que pertence a um módulo | Código usado por outra feature |
| `src/components/ui` | Primitivas geradas pelo shadcn | Edição manual, regra de produto |
| `src/components/ds` | Compostos e primitivas com variante própria | Repasse sem mudança de um componente de `ui` |
| `src/components/layout` | Estruturas globais (shell, header, sidebar) | Regra de negócio |
| `src/core` | Infraestrutura: api, cache, utils | Import de app, feature, ds, ui, layout ou providers |
| `src/hooks` | Hooks usados por mais de uma feature | Import de tela ou feature |
| `src/config` | Configuração declarativa (site, navegação) | Lógica |
| `src/providers` | Composição dos providers globais | — |
| `src/themes` | `globals.css` (shadcn) e `tokens.css` (base) | CSS de feature |

Não existe `src/lib` nem pasta vazia. Uma pasta nasce quando ganha conteúdo real.

## Rotas e features

```tsx
// src/app/pedidos/page.tsx
import { OrdersFeature } from "@/features/orders/feature";

export default function Page() {
  return <OrdersFeature />;
}
```

Uma feature cresce sob demanda:

```text
src/features/orders/
├── feature.tsx      entrada; exporta OrdersFeature
├── components/      componentes só desta feature
├── hooks/           queries, mutations e estado reaproveitado na feature
├── schemas/         Zod, transformações de formulário e payload
├── types/           contratos usados em mais de um arquivo
├── utils/           funções puras, query keys, constantes
└── __mocks__/       dados fictícios
```

Tipo ou função usada por um único componente fica no próprio arquivo. Só sobe quando houver reuso real.

## Gerar um módulo

Crie módulos com o gerador em vez de copiar uma feature existente:

```bash
__RUN__ generate:module
__RUN__ generate:module --name=orders --label=Pedidos --route=pedidos --entity=Order
```

Ele cria `module.ts`, `feature.tsx` e a rota fina, registra o módulo em `app-modules.ts` e formata com o Biome. No dashboard, cria também a tabela com colunas, o tipo da entidade e os `__mocks__`, e acrescenta o item ao primeiro grupo do `navigation.ts`. `--dry-run` mostra o plano sem escrever; arquivo existente só é sobrescrito com `--force`. Rodar duas vezes não duplica o registro.

O gerador fica em `scripts/`: a casca (`generate-module.mjs`) faz perguntas e mexe no disco, e as decisões ficam em funções puras em `scripts/core/`.

## Módulos

Toda feature com rota tem um `module.ts` que satisfaz `AppModuleConfig` (`src/config/app-module.ts`):

```ts
export const ORDERS_MODULE = {
  id: "orders",
  label: "Pedidos",
  description: "Listagem e detalhe de pedidos.",
  routes: {
    list: "/pedidos",
    details: (id: string) => `/pedidos/${encodeURIComponent(id)}`,
  },
  flags: { enabled: true },
} as const satisfies AppModuleConfig;
```

- `src/config/app-modules.ts` é o registro explícito dos módulos. Não é barrel: só lista.
- Rota nunca é escrita à mão em componente. Links usam o descriptor: `ORDERS_MODULE.routes.details(id)`.
- Flag que só faz sentido para um módulo fica no `flags` do próprio `module.ts`.

## Feature flags globais

Flags transversais ficam em `src/config/feature-flags.ts`, lidas de variáveis `NEXT_PUBLIC_*` com `readBooleanFlag`:

```ts
export const FEATURE_FLAGS = {
  mocks: readBooleanFlag(process.env.NEXT_PUBLIC_MOCKS_ENABLED, process.env.NODE_ENV !== "production"),
} as const;
```

- Leia `process.env.NEXT_PUBLIC_X` por extenso. Acesso dinâmico (`process.env[chave]`) chega `undefined` no navegador.
- O valor de `NEXT_PUBLIC_*` congela no build.
- Toda variável nova entra no `.env.example`, com um comentário dizendo o que ela faz.

## Configuração do site

`src/config/site-config.ts` guarda nome, descrição e, com SEO, URL e locale. A metadata do layout, o `robots.ts`, o `sitemap.ts` e a imagem Open Graph leem dali.

## Server e Client Components

- Server Component por padrão. `"use client"` só onde há estado, efeito, evento ou API do navegador, o mais perto da folha possível.
- Prefira os recursos do Next antes de solução manual: `next/image`, `next/link`, `next/font`, `loading.tsx`, `error.tsx`.

## Proibido

- Importar uma feature a partir de outra.
- Barrel (`index.ts` que só reexporta).
- Abstração antecipada: componente genérico, hook ou wrapper "para reaproveitar depois" com um único uso.
