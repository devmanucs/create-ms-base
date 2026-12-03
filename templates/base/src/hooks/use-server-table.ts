"use client";

import {
  functionalUpdate,
  type OnChangeFn,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import { toServerParams } from "@/core/table/server-params";

const DEFAULT_PAGE_SIZE = 10;
const ORDERS = ["asc", "desc"] as const;

// Página, ordenação e busca vivem na URL; `params` vai direto para o useFetch.
export function useServerTable(defaultPageSize = DEFAULT_PAGE_SIZE) {
  const [query, setQuery] = useQueryStates(
    {
      page: parseAsInteger.withDefault(1),
      pageSize: parseAsInteger.withDefault(defaultPageSize),
      sort: parseAsString,
      order: parseAsStringLiteral(ORDERS),
      search: parseAsString.withDefault(""),
    },
    { history: "replace", clearOnDefault: true },
  );

  const pagination: PaginationState = { pageIndex: query.page - 1, pageSize: query.pageSize };
  const sorting: SortingState = query.sort
    ? [{ id: query.sort, desc: query.order === "desc" }]
    : [];

  const onPaginationChange: OnChangeFn<PaginationState> = (updater) => {
    const next = functionalUpdate(updater, pagination);

    void setQuery({ page: next.pageIndex + 1, pageSize: next.pageSize });
  };

  const onSortingChange: OnChangeFn<SortingState> = (updater) => {
    const [next] = functionalUpdate(updater, sorting);

    void setQuery({
      sort: next?.id ?? null,
      order: next ? (next.desc ? "desc" : "asc") : null,
      page: 1,
    });
  };

  const setSearch = (search: string) => {
    void setQuery({ search, page: 1 });
  };

  return {
    params: toServerParams({ pagination, sorting, search: query.search }),
    search: query.search,
    setSearch,
    table: { pagination, sorting, onPaginationChange, onSortingChange },
  };
}
