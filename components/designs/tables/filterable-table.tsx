"use client";

import { useId, useState } from "react";
import { DataTable } from "./data-table";
import { filterTableRows } from "./table-operations";
import type { TableProps, TableRecord } from "./table-types";

export function FilterableTable<T extends TableRecord>({
  rows,
  columns,
  filterKey,
  ...props
}: TableProps<T> & { filterKey?: string }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const filterColumn = columns.find((column) => column.key === filterKey);
  const options = filterColumn
    ? [...new Set(rows.map((row) => String(filterColumn.value(row))))]
    : [];
  const filtered = filterTableRows(rows, columns, query, filterKey, filter);
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap gap-3">
        <label className="sr-only" htmlFor={id}>
          テーブル内を検索
        </label>
        <input
          id={id}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="検索"
          className="min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
        />
        {filterColumn && (
          <select
            aria-label={`${filterColumn.label}で絞り込み`}
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">すべての{filterColumn.label}</option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        )}
      </div>
      <p role="status" className="text-sm text-neutral-500">
        {filtered.length}件
      </p>
      <DataTable {...props} rows={filtered} columns={columns} />
    </div>
  );
}
