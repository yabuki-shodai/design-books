"use client";

import { useState } from "react";
import { DataTable } from "./data-table";
import type { TableColumn, TableProps, TableRecord } from "./table-types";

export function SelectableTable<T extends TableRecord>({
  rows,
  columns,
  onSelectionChange,
  ...props
}: TableProps<T> & { onSelectionChange?: (ids: string[]) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const visibleSelected = selected.filter((id) => rows.some((row) => row.id === id));
  const all = rows.length > 0 && visibleSelected.length === rows.length;
  const partial = visibleSelected.length > 0 && !all;
  function update(ids: string[]) {
    setSelected(ids);
    onSelectionChange?.(ids);
  }
  const selection: TableColumn<T> = {
    key: "selection",
    label: "選択",
    value: () => "",
    align: "center",
    header: (
      <input
        type="checkbox"
        aria-label="すべての行を選択"
        checked={all}
        disabled={!rows.length}
        ref={(node) => {
          if (node) node.indeterminate = partial;
        }}
        onChange={() => update(all ? [] : rows.map((row) => row.id))}
        className="size-4 accent-blue-600"
      />
    ),
    render: (row) => (
      <input
        type="checkbox"
        aria-label={`${columns[0]?.value(row) ?? row.id}を選択`}
        checked={selected.includes(row.id)}
        onChange={() =>
          update(
            selected.includes(row.id)
              ? selected.filter((id) => id !== row.id)
              : [...selected, row.id],
          )
        }
        className="size-4 accent-blue-600"
      />
    ),
  };
  return (
    <div className="w-full space-y-3">
      <p role="status" className="text-sm text-neutral-600">
        {visibleSelected.length}件選択中
      </p>
      <DataTable {...props} rows={rows} columns={[selection, ...columns]} />
    </div>
  );
}
