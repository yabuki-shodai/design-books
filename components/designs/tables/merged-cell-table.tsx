"use client";

import { type ReactNode } from "react";

/**
 * セル結合テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type MergedCell = {
  key: string;
  content: ReactNode;
  rowSpan?: number;
  colSpan?: number;
  header?: boolean;
  scope?: "row" | "col" | "rowgroup" | "colgroup";
};

function ReportFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-4xl overflow-x-auto border border-neutral-200 bg-white p-4 text-sm text-neutral-900 sm:p-8 print:max-w-none print:overflow-visible print:border-0 print:p-0 print:text-[10pt] [&_table]:w-full [&_table]:min-w-[36rem] [&_table]:border-collapse print:[&_table]:min-w-0 [&_tr]:break-inside-avoid">
      {children}
    </div>
  );
}

const reportCell =
  "border border-neutral-400 px-3 py-3 align-top break-words print:px-2 print:py-2";

const reportHead = `${reportCell} bg-neutral-50 text-left font-medium print:bg-white`;

function MergedCellTable({
  label,
  rows,
}: {
  label: string;
  rows: readonly (readonly MergedCell[])[];
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="sr-only">{label}</caption>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((item) => {
                const Cell = item.header ? "th" : "td";
                return (
                  <Cell
                    key={item.key}
                    scope={item.header ? (item.scope ?? "row") : undefined}
                    rowSpan={item.rowSpan}
                    colSpan={item.colSpan}
                    className={item.header ? reportHead : reportCell}
                  >
                    {item.content}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </ReportFrame>
  );
}

function TablePreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-8 print:max-w-none print:p-0">
      {children}
    </div>
  );
}

const mergedRows: MergedCell[][] = [
  [
    { key: "area", content: "施設", header: true, scope: "col" },
    { key: "room", content: "部屋", header: true, scope: "col" },
    { key: "morning", content: "午前", header: true, scope: "col" },
    { key: "afternoon", content: "午後", header: true, scope: "col" },
  ],
  [
    { key: "floor", content: "本館 2階", header: true, scope: "rowgroup", rowSpan: 2 },
    { key: "a", content: "会議室A", header: true },
    { key: "training", content: "全社研修（9:00〜17:00）", colSpan: 2 },
  ],
  [
    { key: "b", content: "会議室B", header: true },
    { key: "meeting", content: "営業会議" },
    { key: "review", content: "開発レビュー" },
  ],
  [
    { key: "floor3", content: "本館 3階", header: true },
    { key: "hall", content: "多目的ホール", header: true },
    { key: "event", content: "採用説明会", colSpan: 2 },
  ],
];

const MergedCellTablePreview = () => (
  <TablePreviewFrame>
    <MergedCellTable label="施設利用予定表" rows={mergedRows} />
  </TablePreviewFrame>
);

export { MergedCellTable };
export type { MergedCell };
export { MergedCellTablePreview as Example };
