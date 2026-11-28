"use client";

import { useId, useState } from "react";
import { DataTable } from "./data-table";
import type { TableColumn } from "./table-types";

export type EditableRow = { id: string; name: string; department: string; amount: number };
type EditableKey = "name" | "department" | "amount";

export function EditableTable({
  initialRows,
  onRowsChange,
}: {
  initialRows: readonly EditableRow[];
  onRowsChange?: (rows: EditableRow[]) => void;
}) {
  const id = useId();
  const [rows, setRows] = useState([...initialRows]);
  const [editing, setEditing] = useState<{ rowId: string; key: EditableKey } | null>(null);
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
