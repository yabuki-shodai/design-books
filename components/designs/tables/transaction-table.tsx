"use client";

import { type ReactNode, Fragment } from "react";

/**
 * 取引履歴テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type TransactionRow = {
  id: string;
  date: string;
  description: string;
  method: string;
  amount: number;
  status: string;
};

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

const columns: TableColumn<TransactionRow>[] = [
  { key: "date", label: "日付", value: (row) => row.date },
  { key: "description", label: "取引内容", value: (row) => row.description, rowHeader: true },
  { key: "method", label: "支払方法", value: (row) => row.method },
  {
    key: "amount",
    label: "金額",
    value: (row) => row.amount,
    align: "right",
    render: (row) => (
      <span className={row.amount < 0 ? "text-red-700" : "text-emerald-700"}>
        {row.amount.toLocaleString("ja-JP", {
          style: "currency",
          currency: "JPY",
          signDisplay: "always",
        })}
      </span>
    ),
  },
  { key: "status", label: "状態", value: (row) => row.status },
];

function TransactionTable({ rows }: { rows: readonly TransactionRow[] }) {
  return <DataTable rows={rows} columns={columns} label="取引履歴" />;
}

function TablePreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-8 print:max-w-none print:p-0">
      {children}
    </div>
  );
}

const TransactionTablePreview = () => (
  <TablePreviewFrame>
    <TransactionTable
      rows={[
        {
          id: "t1",
          date: "2026/11/25",
          description: "サービス利用料",
          method: "クレジットカード",
          amount: -4980,
          status: "支払済み",
        },
        {
          id: "t2",
          date: "2026/11/24",
          description: "売上入金",
          method: "銀行振込",
          amount: 128000,
          status: "入金確認",
        },
        {
          id: "t3",
          date: "2026/11/22",
          description: "返金",
          method: "クレジットカード",
          amount: 1980,
          status: "返金完了",
        },
      ]}
    />
  </TablePreviewFrame>
);

export { TransactionTable };
export type { TransactionRow };
export { TransactionTablePreview as Example };
