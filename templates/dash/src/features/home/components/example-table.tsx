"use client";

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

import { EXAMPLE_RECORDS } from "@/features/home/__mocks__/example-records";
import type { ExampleRecord } from "@/features/home/types/example-record";
import { createDataTableColumnHelper } from "@ds/data-table/create-column-helper";
import { DataTable } from "@ds/data-table/data-table";
import { DataTableColumnHeader } from "@ds/data-table/data-table-column-header";

const columnHelper = createDataTableColumnHelper<ExampleRecord>();

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nome" />,
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="E-mail" />,
  }),
  columnHelper.accessor("createdAt", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Criado em" />,
    cell: (info) => format(info.getValue(), "dd/MM/yyyy", { locale: ptBR }),
    meta: { align: "end" },
  }),
]);

export function ExampleTable() {
  return (
    <DataTable columns={columns} data={EXAMPLE_RECORDS} getRowId={(record) => record.id} />
  );
}
