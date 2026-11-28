import { DataTable } from "./data-table";
import type { TableProps, TableRecord } from "./table-types";

export function CompactTable<T extends TableRecord>(props: TableProps<T>) {
  return <DataTable {...props} variant="compact" />;
}
