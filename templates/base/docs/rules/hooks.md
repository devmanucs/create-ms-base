# Hooks

## Globais (`src/hooks`)

| Hook | Arquivo | Uso |
| --- | --- | --- |
| `useFetch`, `useCreate`, `useUpdate`, `useDelete` | `use-crud.ts` | Toda comunicação com a API no cliente |
| `useDebouncedCallback` | `use-debounce.ts` | Busca e filtro enquanto a pessoa digita |
| `useMediaQuery` | `use-media-query.ts` | Ler uma media query no cliente |
| `useIsMobile` | `use-mobile.ts` | Abaixo do breakpoint `md` |
| `useCopyToClipboard` | `use-copy-to-clipboard.ts` | Copiar texto com estado `hasCopied` |
| `useServerTable` | `use-server-table.ts` | Tabela paginada, ordenada e buscada no servidor, com o estado na URL |

Antes de escrever um hook, confira esta tabela. Duplicar um deles dentro de uma feature é erro.

## Quando criar um hook global

Só quando **duas features diferentes** precisam dele hoje. Com um único uso, o hook fica em `src/features/<nome>/hooks/`. Hook global não importa tela, feature nem componente; o ESLint bloqueia.

## Regras

- `useEffect` é bloqueado pelo lint fora de `components/ui`. Estado derivado é calculado no render; assinatura de fonte externa usa `useSyncExternalStore`; reação a evento fica no handler.
- Estado local (`useState`) mora no componente que usa e sobe só até onde for necessário.
- Context API só para estado de UI compartilhado entre partes distantes da árvore (tema, sessão, fluxo de várias etapas).
- Não adicione outra lib de estado global (Zustand, Redux, Jotai) sem decisão explícita.
