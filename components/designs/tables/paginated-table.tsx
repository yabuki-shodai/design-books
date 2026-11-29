"use client";

import { type ReactNode, useState, Fragment } from "react";

/**
 * ページ付きテーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type TableRecord = {
  id: string;
};

type TableColumn<T> = {
  key: string;
  label: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  header?: ReactNode;
  align?: "left" | "center" | "right";
  rowHeader?: boolean;
};

type TableProps<T extends TableRecord> = {
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  label: string;
  className?: string;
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

type DataTableProps<T extends TableRecord> = TableProps<T> & {
  variant?: "plain" | "striped" | "bordered" | "hover" | "compact";
  stickyHeader?: boolean;
  stickyColumn?: boolean;
  sort?: {
    key: string;
    direction: "ascending" | "descending";
  } | null;
  renderHeader?: (column: TableColumn<T>) => ReactNode;
  details?: (row: T) => {
    id: string;
    content: ReactNode;
  } | null;
  footer?: ReactNode;
};

function DataTable<T extends TableRecord>({
  rows,
  columns,
  label,
  variant = "plain",
  stickyHeader = false,
  stickyColumn = false,
  sort,
  renderHeader,
  details,
  footer,
  className = "",
}: DataTableProps<T>) {
  const padding = variant === "compact" ? "px-3 py-1.5" : "px-4 py-3";
  const border =
    variant === "bordered" ? "border border-neutral-300" : "border-b border-neutral-200";
  const align = (column: TableColumn<T>) =>
    column.align === "right"
      ? "text-right tabular-nums"
      : column.align === "center"
        ? "text-center"
        : "text-left";
  return (
    <div
      className={`w-full overflow-auto rounded-lg border border-neutral-200 bg-white ${stickyHeader ? "max-h-80" : ""} ${className}`}
    >
      <table className="w-full min-w-[36rem] border-collapse text-sm text-neutral-700">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-neutral-50 text-neutral-600">
          <tr>
            {columns.map((column, index) => (
              <th
                key={column.key}
                scope="col"
                aria-sort={sort?.key === column.key ? sort.direction : undefined}
                className={`${padding} ${border} ${align(column)} font-medium ${stickyHeader ? "sticky top-0 z-20 bg-neutral-50" : ""} ${stickyColumn && index === 0 ? "sticky left-0 z-30 bg-neutral-50" : ""}`}
              >
                {renderHeader ? renderHeader(column) : (column.header ?? column.label)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-neutral-500">
                該当するデータがありません。
              </td>
            </tr>
          )}
          {rows.map((row, rowIndex) => {
            const detail = details?.(row);
            return (
              <Fragment key={row.id}>
                <tr
                  className={`${variant === "striped" && rowIndex % 2 === 1 ? "bg-neutral-50" : "bg-white"} ${variant === "hover" ? "hover:bg-blue-50" : ""}`}
                >
                  {columns.map((column, index) => {
                    const Cell = column.rowHeader ? "th" : "td";
                    return (
                      <Cell
                        key={column.key}
                        scope={column.rowHeader ? "row" : undefined}
                        className={`${padding} ${border} ${align(column)} ${column.rowHeader ? "font-medium text-neutral-900" : ""} ${stickyColumn && index === 0 ? "sticky left-0 z-10 bg-inherit" : ""}`}
                      >
                        {column.render ? column.render(row) : column.value(row)}
                      </Cell>
                    );
                  })}
                </tr>
                {detail && (
                  <tr id={detail.id}>
                    <td
                      colSpan={columns.length}
                      className="border-b border-neutral-200 bg-neutral-50 p-5"
                    >
                      {detail.content}
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
        {footer && <tfoot className="bg-neutral-50 font-medium text-neutral-900">{footer}</tfoot>}
      </table>
    </div>
  );
}

function PaginatedTable<T extends TableRecord>({
  rows,
  initialPageSize = 5,
  ...props
}: TableProps<T> & {
  initialPageSize?: number;
}) {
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

function TablePreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-8 print:max-w-none print:p-0">
      {children}
    </div>
  );
}

type SampleTableRow = {
  id: string;
  name: string;
  department: string;
  amount: number;
  updatedAt: string;
  email: string;
};

const sampleRows: SampleTableRow[] = [
  {
    id: "u1",
    name: "山田 花子",
    department: "営業部",
    amount: 12800,
    updatedAt: "2026/11/25",
    email: "hanako.yamada@example.com",
  },
  {
    id: "u2",
    name: "佐藤 健",
    department: "開発部",
    amount: 8400,
    updatedAt: "2026/11/24",
    email: "ken.sato@example.com",
  },
  {
    id: "u3",
    name: "鈴木 美咲",
    department: "総務部",
    amount: 15600,
    updatedAt: "2026/11/23",
    email: "misaki.suzuki@example.com",
  },
  {
    id: "u4",
    name: "田中 直樹",
    department: "開発部",
    amount: 7200,
    updatedAt: "2026/11/22",
    email: "naoki.tanaka@example.com",
  },
  {
    id: "u5",
    name: "伊藤 彩",
    department: "営業部",
    amount: 9600,
    updatedAt: "2026/11/21",
    email: "aya.ito@example.com",
  },
  {
    id: "u6",
    name: "渡辺 翔",
    department: "総務部",
    amount: 4800,
    updatedAt: "2026/11/20",
    email: "sho.watanabe@example.com",
  },
  {
    id: "u7",
    name: "中村 優子",
    department: "営業部",
    amount: 18000,
    updatedAt: "2026/11/19",
    email: "yuko.nakamura@example.com",
  },
  {
    id: "u8",
    name: "小林 大輔",
    department: "開発部",
    amount: 11200,
    updatedAt: "2026/11/18",
    email: "daisuke.kobayashi@example.com",
  },
  {
    id: "u9",
    name: "加藤 真央",
    department: "総務部",
    amount: 6400,
    updatedAt: "2026/11/17",
    email: "mao.kato@example.com",
  },
  {
    id: "u10",
    name: "吉田 裕介",
    department: "営業部",
    amount: 13600,
    updatedAt: "2026/11/16",
    email: "yusuke.yoshida@example.com",
  },
  {
    id: "u11",
    name: "山本 沙織",
    department: "開発部",
    amount: 8800,
    updatedAt: "2026/11/15",
    email: "saori.yamamoto@example.com",
  },
  {
    id: "u12",
    name: "松本 航",
    department: "総務部",
    amount: 5200,
    updatedAt: "2026/11/14",
    email: "wataru.matsumoto@example.com",
  },
];

const sampleColumns: TableColumn<SampleTableRow>[] = [
  { key: "name", label: "氏名", value: (row) => row.name, rowHeader: true },
  { key: "department", label: "部署", value: (row) => row.department },
  {
    key: "amount",
    label: "月額費用",
    value: (row) => row.amount,
    align: "right",
    render: (row) => `¥${row.amount.toLocaleString("ja-JP")}`,
  },
  { key: "updatedAt", label: "更新日", value: (row) => row.updatedAt },
];

const PaginatedTablePreview = () => (
  <TablePreviewFrame>
    <PaginatedTable rows={sampleRows} columns={sampleColumns} label="ページ付き利用者一覧" />
  </TablePreviewFrame>
);

export { PaginatedTable };
export { PaginatedTablePreview as Example };
