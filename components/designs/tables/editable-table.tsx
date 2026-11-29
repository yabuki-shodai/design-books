"use client";

import { useId, useState, type ReactNode, Fragment } from "react";

/**
 * セル編集テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type EditableRow = {
  id: string;
  name: string;
  department: string;
  amount: number;
};

type EditableKey = "name" | "department" | "amount";

type TableColumn<T> = {
  key: string;
  label: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  header?: ReactNode;
  align?: "left" | "center" | "right";
  rowHeader?: boolean;
};

type TableRecord = {
  id: string;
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

function EditableTable({
  initialRows,
  onRowsChange,
}: {
  initialRows: readonly EditableRow[];
  onRowsChange?: (rows: EditableRow[]) => void;
}) {
  const id = useId();
  const [rows, setRows] = useState([...initialRows]);
  const [editing, setEditing] = useState<{
    rowId: string;
    key: EditableKey;
  } | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  function commit() {
    if (!editing) return;
    const value = draft.trim();
    if (
      !value ||
      value.length > 100 ||
      (editing.key === "amount" && (!Number.isFinite(Number(value)) || Number(value) < 0))
    ) {
      setError("文字は1〜100文字、金額は0以上の数値を入力してください。");
      return;
    }
    const updated = rows.map((row) =>
      row.id === editing.rowId
        ? { ...row, [editing.key]: editing.key === "amount" ? Number(value) : value }
        : row,
    );
    setRows(updated);
    onRowsChange?.(updated);
    setEditing(null);
    setError("");
    setMessage("セルを更新しました。");
  }
  const labels: Record<EditableKey, string> = {
    name: "氏名",
    department: "部署",
    amount: "月額費用",
  };
  const columns: TableColumn<EditableRow>[] = (["name", "department", "amount"] as const).map(
    (key) => ({
      key,
      label: labels[key],
      value: (row) => row[key],
      align: key === "amount" ? "right" : "left",
      render: (row) =>
        editing?.rowId === row.id && editing.key === key ? (
          <div>
            <input
              autoFocus
              aria-label={`${row.name}の${labels[key]}`}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              type={key === "amount" ? "number" : "text"}
              min={key === "amount" ? 0 : undefined}
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                setError("");
              }}
              onBlur={commit}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return;
                if (event.key === "Enter") {
                  event.preventDefault();
                  commit();
                }
                if (event.key === "Escape") {
                  setEditing(null);
                  setError("");
                }
              }}
              className={`w-full min-w-24 rounded border border-blue-600 bg-white px-2 py-1 outline-none ${key === "amount" ? "text-right tabular-nums" : "text-left"}`}
            />
            {error && (
              <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600">
                {error}
              </p>
            )}
          </div>
        ) : (
          <button
            type="button"
            aria-label={`${row.name}の${labels[key]}を編集`}
            className={`w-full rounded px-2 py-1 text-inherit underline decoration-dotted underline-offset-4 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${key === "amount" ? "text-right tabular-nums" : "text-left"}`}
            onClick={() => {
              setEditing({ rowId: row.id, key });
              setDraft(String(row[key]));
              setError("");
              setMessage("");
            }}
          >
            {key === "amount"
              ? row.amount.toLocaleString("ja-JP", { style: "currency", currency: "JPY" })
              : row[key]}
          </button>
        ),
    }),
  );
  return (
    <div className="w-full space-y-3">
      <DataTable rows={rows} columns={columns} label="編集可能な利用者一覧" />
      <p role="status" className="text-sm text-neutral-500">
        {message || "セルを選択して編集できます。Enterで確定、Escで取り消します。"}
      </p>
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

const EditableTablePreview = () => (
  <TablePreviewFrame>
    <EditableTable initialRows={sampleRows.slice(0, 4)} />
  </TablePreviewFrame>
);

export { EditableTable };
export type { EditableRow };
export { EditableTablePreview as Example };
