import { DataTable } from "./data-table";
import type { TableColumn } from "./table-types";

export type TransactionRow = {
  id: string;
  date: string;
  description: string;
  method: string;
  amount: number;
  status: string;
};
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
export function TransactionTable({ rows }: { rows: readonly TransactionRow[] }) {
  return <DataTable rows={rows} columns={columns} label="取引履歴" />;
}
