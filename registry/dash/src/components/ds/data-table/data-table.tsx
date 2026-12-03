"use client";

import {
  type ColumnDef,
  type OnChangeFn,
  type PaginationState,
  type RowData,
  type SortingState,
  useTable,
} from "@tanstack/react-table";

import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/core/utils/cn";
import {
  DATA_TABLE_FEATURES,
  type DataTableColumnMeta,
  type DataTableFeatures,
} from "@ds/data-table/data-table-features";
import { DataTablePagination } from "@ds/data-table/data-table-pagination";

export type DataTableServerMode = {
  rowCount: number;
  pagination: PaginationState;
  sorting: SortingState;
  onPaginationChange: OnChangeFn<PaginationState>;
  onSortingChange: OnChangeFn<SortingState>;
  isFetching?: boolean;
};

export type DataTableProps<TData extends RowData> = {
  columns: ReadonlyArray<ColumnDef<DataTableFeatures, TData, unknown>>;
  data: ReadonlyArray<TData>;
  getRowId?: (row: TData, index: number) => string;
  emptyMessage?: string;
  server?: DataTableServerMode;
};

const ALIGNMENT = { start: "text-left", center: "text-center", end: "text-right" } as const;

const alignmentOf = (meta?: DataTableColumnMeta) => ALIGNMENT[meta?.align ?? "start"];

export function DataTable<TData extends RowData>({
  columns,
  data,
  getRowId,
  emptyMessage = "Nenhum registro encontrado.",
  server,
}: DataTableProps<TData>) {
  const table = useTable(
    {
      columns,
      data,
      features: DATA_TABLE_FEATURES,
      getRowId,
      initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
      ...(server
        ? {
            manualPagination: true,
            manualSorting: true,
            rowCount: server.rowCount,
            onPaginationChange: server.onPaginationChange,
            onSortingChange: server.onSortingChange,
            state: { pagination: server.pagination, sorting: server.sorting },
          }
        : {}),
    },
    (state) => ({ pagination: state.pagination, sorting: state.sorting }),
  );

  const rows = table.getRowModel().rows;
  const columnCount = table.getVisibleLeafColumns().length;
  const rowCount = server ? server.rowCount : table.getPrePaginatedRowModel().rows.length;

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div
        aria-busy={server?.isFetching || undefined}
        className="overflow-x-auto rounded-xl bg-surface-raised shadow-raised"
      >
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sorting = header.column.getIsSorted();

                  return (
                    <TableHead
                      aria-sort={
                        sorting === "asc" ? "ascending" : sorting === "desc" ? "descending" : undefined
                      }
                      className={alignmentOf(header.column.columnDef.meta)}
                      colSpan={header.colSpan}
                      key={header.id}
                    >
                      {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className={cn("transition-opacity", server?.isFetching && "opacity-60")}>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columnCount}>
                  <Empty>
                    <EmptyHeader>
                      <EmptyTitle>Nenhum resultado</EmptyTitle>
                      <EmptyDescription>{emptyMessage}</EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell className={alignmentOf(cell.column.columnDef.meta)} key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination pagination={table.state.pagination} rowCount={rowCount} table={table} />
    </div>
  );
}
