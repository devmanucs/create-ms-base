import type { PaginationState, SortingState } from "@tanstack/react-table";

export type ServerTableState = {
  pagination: PaginationState;
  sorting: SortingState;
  search: string;
};

// Único ponto que traduz o estado da tabela para os parâmetros que o backend aceita.
export function toServerParams({ pagination, sorting, search }: ServerTableState) {
  const [sort] = sorting;

  return {
    page: pagination.pageIndex + 1,
    pageSize: pagination.pageSize,
    ...(sort && { sort: sort.id, order: sort.desc ? "desc" : "asc" }),
    ...(search && { search }),
  };
}
