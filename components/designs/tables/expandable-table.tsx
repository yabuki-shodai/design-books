"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { DataTable } from "./data-table";
import type { TableColumn, TableProps, TableRecord } from "./table-types";

export function ExpandableTable<T extends TableRecord>({
  rows,
  columns,
  renderDetails,
  ...props
}: TableProps<T> & { renderDetails: (row: T) => ReactNode }) {
  const id = useId();
  const [expanded, setExpanded] = useState<string[]>([]);
  const toggle: TableColumn<T> = {
    key: "expand",
    label: "詳細",
    value: () => "",
    render: (row) => (
      <button
        type="button"
        aria-label={`${columns[0]?.value(row) ?? row.id}の詳細`}
        aria-expanded={expanded.includes(row.id)}
        aria-controls={`${id}-${row.id}`}
        className="rounded p-1 focus-visible:outline-2 focus-visible:outline-blue-600"
        onClick={() =>
          setExpanded((current) =>
            current.includes(row.id)
              ? current.filter((value) => value !== row.id)
              : [...current, row.id],
          )
        }
      >
        <ChevronRight
          aria-hidden="true"
          className={`size-4 ${expanded.includes(row.id) ? "rotate-90" : ""}`}
        />
      </button>
    ),
  };
  return (
    <DataTable
      {...props}
      rows={rows}
      columns={[toggle, ...columns]}
      details={(row) =>
        expanded.includes(row.id) ? { id: `${id}-${row.id}`, content: renderDetails(row) } : null
      }
    />
  );
}
