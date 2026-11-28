"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { DataTable } from "./data-table";
import { sortTableRows } from "./table-operations";
import type { TableProps, TableRecord } from "./table-types";

export function SortableTable<T extends TableRecord>({ rows, columns, ...props }: TableProps<T>) {
  const [sort, setSort] = useState<{ key: string; direction: "ascending" | "descending" } | null>(
    null,
  );
  const column = columns.find((item) => item.key === sort?.key);
  const sortedRows = column && sort ? sortTableRows(rows, column, sort.direction) : rows;
  return (
    <DataTable
      {...props}
      rows={sortedRows}
      columns={columns}
      sort={sort}
      renderHeader={(item) => {
        const Icon =
          sort?.key !== item.key
            ? ArrowUpDown
            : sort.direction === "ascending"
              ? ArrowUp
              : ArrowDown;
        return (
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded py-1 font-medium focus-visible:outline-2 focus-visible:outline-blue-600"
            onClick={() =>
              setSort({
                key: item.key,
                direction:
                  sort?.key === item.key && sort.direction === "ascending"
                    ? "descending"
                    : "ascending",
              })
            }
          >
            {item.label}
            <Icon aria-hidden="true" className="size-3.5" />
          </button>
        );
      }}
    />
  );
}
