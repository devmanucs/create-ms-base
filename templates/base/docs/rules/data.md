# Dados remotos

## Onde buscar

1. **Server Component** quando o dado pode ser resolvido no servidor e não precisa viver no cliente. Mutação por Server Action com `revalidatePath`/`revalidateTag`.
2. **`@/hooks/use-crud`** quando o dado vive no cliente: tela interativa, polling, refetch em foco, paginação, atualização otimista.

Tela e componente nunca chamam `fetch` nem axios. O axios só existe em `src/core/api`; o ESLint bloqueia o resto.

## `useCrud`

```tsx
const orders = useFetch<Order[]>({ queryKey: ordersKeys.list(), route: "/orders" });

const createOrder = useCreate<OrderInput, Order>({
  route: "/orders",
  invalidateKeys: [ordersKeys.all],
});

const updateOrder = useUpdate<OrderInput, Order>({
  route: "/orders",
  method: "put",
  invalidateKeys: [ordersKeys.all],
});

const deleteOrder = useDelete({ route: "/orders", invalidateKeys: [ordersKeys.all] });
```

- `useUpdate` usa `PATCH`; passe `method: "put"` quando o backend pedir substituição completa.
- Mutations mostram toast de sucesso e de erro sozinhas. Passe `onSuccess`/`onError` para trocar o comportamento padrão.
- Loading e erro vêm de `isPending`/`isError` da própria query ou mutation. Não duplique em `useState`.
- As rotas são relativas: o axios usa `baseURL: "/api"` e o `next.config.ts` repassa `/api/*` para `API_URL`.

## Formato da resposta

`src/core/api/unwrap.ts` é o único lugar que conhece o formato do corpo das respostas. Se o backend embrulha em `{ data }`, ajuste `unwrap` ali. Feature nenhuma desembrulha resposta por conta própria.

`readErrorMessage` (no mesmo arquivo) extrai a mensagem de erro do corpo. O interceptor transforma toda falha HTTP em `ApiError`.

## Listagem paginada no servidor

```tsx
const { params, table } = useServerTable();
const orders = useFetch<Page<Order>>({ queryKey: ordersKeys.list(), route: "/orders", params });
```

- `useServerTable` guarda página, tamanho, ordenação e busca na URL (`nuqs`) e devolve `params` prontos para o `useFetch`.
- `src/core/table/server-params.ts` é o único lugar que traduz esse estado para os nomes de parâmetro que o backend aceita.
- `unwrapPage` (em `unwrap.ts`) adapta o corpo paginado ao formato `Page<T>` (`items` e `total`).
- Na data table do dashboard, passe `server={{ ...table, rowCount: orders.data?.total ?? 0, isFetching: orders.isFetching }}`.

## Query keys

Centralizadas por feature em `src/features/<nome>/utils/query-keys.ts`:

```ts
export const ordersKeys = {
  all: ["orders"] as const,
  list: () => [...ordersKeys.all, "list"] as const,
  detail: (id: string) => [...ordersKeys.all, "detail", id] as const,
};
```

Depois de uma mutação, invalide as keys certas por `invalidateKeys`, sem refetch manual.

## Contratos

- Nomes de campo da API são preservados exatamente, inclusive `snake_case`.
- Context API não é cache de servidor. Estado remoto pertence ao TanStack Query.
- Estado navegável (filtro, aba, página) vai para a URL com `nuqs`.
