import { DataTable } from "./data-table";
import type { TableProps, TableRecord } from "./table-types";

export function StickyColumnTable<T extends TableRecord>(props: TableProps<T>) {
  return <DataTable {...props} stickyColumn />;
}
