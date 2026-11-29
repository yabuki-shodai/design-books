"use client";

import { type ReactNode, useId, useState, Fragment } from "react";
import { ChevronRight } from "lucide-react";

/**
 * 行展開テーブル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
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

function ExpandableTable<T extends TableRecord>({
  rows,
  columns,
  renderDetails,
  ...props
}: TableProps<T> & {
  renderDetails: (row: T) => ReactNode;
}) {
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
        aria-controls={expanded.includes(row.id) ? `${id}-${row.id}` : undefined}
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

const ExpandableTablePreview = () => (
  <TablePreviewFrame>
    <ExpandableTable
      rows={sampleRows.slice(0, 4)}
      columns={sampleColumns}
      label="詳細付き利用者一覧"
      renderDetails={(row) => (
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-neutral-500">メールアドレス</dt>
            <dd className="mt-1">{row.email}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">利用者ID</dt>
            <dd className="mt-1">{row.id}</dd>
          </div>
        </dl>
      )}
    />
  </TablePreviewFrame>
);

export { ExpandableTable };
export { ExpandableTablePreview as Example };
