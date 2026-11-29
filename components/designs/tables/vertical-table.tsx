"use client";

import { type ReactNode } from "react";

/**
 * 縦型テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type VerticalTableProps = {
  rows: readonly {
    label: string;
    value: ReactNode;
  }[];
  label: string;
  className?: string;
};

function VerticalTable({ rows, label, className = "" }: VerticalTableProps) {
  return (
    <div
      className={`w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white ${className}`}
    >
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-neutral-200 last:border-b-0">
              <th
                scope="row"
                className="w-1/3 min-w-28 bg-neutral-50 px-4 py-4 font-medium text-neutral-700"
              >
                {row.label}
              </th>
              <td className="px-4 py-4 text-neutral-900">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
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

const VerticalTablePreview = () => (
  <TablePreviewFrame>
    <VerticalTable
      label="契約情報"
      rows={[
        { label: "契約者", value: "株式会社青山企画" },
        { label: "プラン", value: "スタンダード" },
        { label: "契約期間", value: "2026年4月1日〜2027年3月31日" },
        { label: "担当者", value: "山田 花子" },
      ]}
    />
  </TablePreviewFrame>
);

export { VerticalTable };
export type { VerticalTableProps };
export { VerticalTablePreview as Example };
