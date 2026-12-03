"use client";

import type { PaginationState, RowData, Table } from "@tanstack/react-table";

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { DataTableFeatures } from "@ds/data-table/data-table-features";

const PAGE_SIZE_OPTIONS = [10, 25, 50];

export type DataTablePaginationProps<TData extends RowData> = {
  pagination: PaginationState;
  rowCount: number;
  table: Table<DataTableFeatures, TData>;
};

export function DataTablePagination<TData extends RowData>({
  pagination,
  rowCount,
  table,
}: DataTablePaginationProps<TData>) {
  const pageCount = Math.max(table.getPageCount(), 1);

  return (
    <div className="flex flex-col-reverse gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-muted-foreground text-xs">
        {rowCount} {rowCount === 1 ? "linha" : "linhas"}.
      </span>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap font-medium text-xs">Linhas por página</span>
          <Select
            onValueChange={(value) => table.setPageSize(Number(value))}
            value={String(pagination.pageSize)}
          >
            <SelectTrigger aria-label="Linhas por página" className="w-20" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} side="top">
              {PAGE_SIZE_OPTIONS.map((pageSize) => (
                <SelectItem key={pageSize} value={String(pageSize)}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <span className="whitespace-nowrap text-center font-medium text-xs tabular-nums">
          Página {pagination.pageIndex + 1} de {pageCount}
        </span>

        <div className="flex items-center gap-1">
          <Button
            aria-label="Ir para a página anterior"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <IconPlaceholder
              lucide="ChevronLeftIcon"
              hugeicons="ArrowLeft01Icon"
              phosphor="CaretLeftIcon"
              aria-hidden="true"
            />
          </Button>
          <Button
            aria-label="Ir para a próxima página"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <IconPlaceholder
              lucide="ChevronRightIcon"
              hugeicons="ArrowRight01Icon"
              phosphor="CaretRightIcon"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
