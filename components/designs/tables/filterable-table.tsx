"use client";

import { type ReactNode, useId, useState, Fragment } from "react";

/**
 * 検索・絞り込みテーブル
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

function FilterableTable<T extends TableRecord>({
  rows,
  columns,
  filterKey,
  ...props
}: TableProps<T> & {
  filterKey?: string;
}) {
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

const FilterableTablePreview = () => (
  <TablePreviewFrame>
    <FilterableTable
      rows={sampleRows}
      columns={sampleColumns}
      filterKey="department"
      label="検索可能な利用者一覧"
    />
  </TablePreviewFrame>
);

export { FilterableTable };
export { FilterableTablePreview as Example };
