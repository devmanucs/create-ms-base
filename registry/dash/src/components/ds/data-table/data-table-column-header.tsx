"use client";

import type { CellData, Column, RowData } from "@tanstack/react-table";

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@ds/data-table/data-table-features";

export type DataTableColumnHeaderProps<TData extends RowData, TValue extends CellData> = {
  column: Column<DataTableFeatures, TData, TValue>;
  title: string;
};

export function DataTableColumnHeader<TData extends RowData, TValue extends CellData>({
  column,
  title,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <span className="truncate">{title}</span>;
  }

  const sorting = column.getIsSorted();

  return (
    <Button
      className="-ml-2 px-2 text-muted-foreground hover:text-foreground"
      onClick={() => column.toggleSorting(sorting === "asc")}
      size="sm"
      type="button"
      variant="ghost"
    >
      <span className="truncate">{title}</span>
      {sorting === "asc" ? (
        <IconPlaceholder
          lucide="ArrowUpIcon"
          hugeicons="ArrowUp01Icon"
          phosphor="ArrowUpIcon"
          aria-hidden="true"
        />
      ) : sorting === "desc" ? (
        <IconPlaceholder
          lucide="ArrowDownIcon"
          hugeicons="ArrowDown01Icon"
          phosphor="ArrowDownIcon"
          aria-hidden="true"
        />
      ) : (
        <IconPlaceholder
          lucide="ChevronsUpDownIcon"
          hugeicons="UnfoldMoreIcon"
          phosphor="CaretUpDownIcon"
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
