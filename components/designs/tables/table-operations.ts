"use client";

import { type ReactNode } from "react";

/**
 * table-operations.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type TableColumn<T> = {
  key: string;
  label: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  header?: ReactNode;
  align?: "left" | "center" | "right";
  rowHeader?: boolean;
};

function sortTableRows<T>(
  rows: readonly T[],
  column: TableColumn<T>,
  direction: "ascending" | "descending",
) {
  const collator = new Intl.Collator("ja", { numeric: true });
  return [...rows].sort((a, b) => {
    const left = column.value(a),
      right = column.value(b);
    const order =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : collator.compare(String(left), String(right));
    return direction === "ascending" ? order : -order;
  });
}

function filterTableRows<T>(
  rows: readonly T[],
  columns: readonly TableColumn<T>[],
  query: string,
  filterKey?: string,
  filterValue = "",
) {
  const normalize = (value: string | number) =>
    String(value).normalize("NFKC").toLocaleLowerCase("ja");
  const term = normalize(query.trim());
  const filterColumn = columns.find((column) => column.key === filterKey);
  return rows.filter(
    (row) =>
      (!term || columns.some((column) => normalize(column.value(row)).includes(term))) &&
      (!filterValue || !filterColumn || String(filterColumn.value(row)) === filterValue),
  );
}

type TableRecord = {
  id: string;
};

function paginateTableRows<T extends TableRecord>(
  rows: readonly T[],
  page: number,
  requestedPageSize: number,
) {
  const pageSize = Number.isFinite(requestedPageSize)
    ? Math.max(1, Math.floor(requestedPageSize))
    : 5;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Number.isFinite(page)
    ? Math.max(1, Math.min(pageCount, Math.floor(page)))
    : 1;
  const offset = (currentPage - 1) * pageSize;
  return {
    rows: rows.slice(offset, offset + pageSize),
    page: currentPage,
    pageCount,
    start: rows.length ? offset + 1 : 0,
    end: Math.min(offset + pageSize, rows.length),
    total: rows.length,
  };
}

export { sortTableRows };
export { filterTableRows };
export { paginateTableRows };
