import { createColumnHelper, type RowData } from "@tanstack/react-table";

import type { DataTableFeatures } from "@ds/data-table/data-table-features";

export function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>();
}
