"use client";

import { useState } from "react";
import { DataTable } from "./data-table";
import { paginateTableRows } from "./table-operations";
import type { TableProps, TableRecord } from "./table-types";

export function PaginatedTable<T extends TableRecord>({
  rows,
  initialPageSize = 5,
  ...props
}: TableProps<T> & { initialPageSize?: number }) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(Math.max(1, Math.floor(initialPageSize) || 5));
  const result = paginateTableRows(rows, page, pageSize);
  const buttonClass =
    "rounded border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="w-full space-y-4">
      <DataTable {...props} rows={result.rows} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-neutral-500">
          {result.total}件中 {result.start}–{result.end}件
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="1ページの表示件数"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
            className="rounded border border-neutral-300 bg-white px-2 py-2 text-sm"
          >
            {[...new Set([pageSize, 5, 10, 20])]
              .sort((a, b) => a - b)
              .map((size) => (
                <option key={size} value={size}>
                  {size}件
                </option>
              ))}
          </select>
          <nav aria-label="テーブルのページ">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={result.page === 1}
                className={buttonClass}
                onClick={() => setPage(result.page - 1)}
              >
                前へ
              </button>
              {Array.from(
                { length: Math.min(3, result.pageCount) },
                (_, index) => Math.max(1, Math.min(result.page - 1, result.pageCount - 2)) + index,
              ).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-current={value === result.page ? "page" : undefined}
                  className={`${buttonClass} ${value === result.page ? "bg-neutral-900 text-white" : ""}`}
                  onClick={() => setPage(value)}
                >
                  {value}
                </button>
              ))}
              <button
                type="button"
                disabled={result.page === result.pageCount}
                className={buttonClass}
                onClick={() => setPage(result.page + 1)}
              >
                次へ
              </button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
