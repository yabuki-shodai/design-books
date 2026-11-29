"use client";

import { type ReactNode, Fragment } from "react";

/**
 * 複数段見出しテーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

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

function MultiHeaderTable({
  periods,
  rows,
}: {
  periods: readonly [string, string];
  rows: readonly {
    id: string;
    department: string;
    sales: readonly [number, number];
    profit: readonly [number, number];
  }[];
}) {
  return (
    <ReportFrame>
      <table>
        <caption className="sr-only">部門別売上・利益比較（万円）</caption>
        <thead>
          <tr>
            <th scope="col" rowSpan={2} className={reportHead}>
              部門
            </th>
            {periods.map((period) => (
              <th key={period} scope="colgroup" colSpan={2} className={`${reportHead} text-center`}>
                {period}
              </th>
            ))}
          </tr>
          <tr>
            {periods.map((period) => (
              <Fragment key={period}>
                <th key={`${period}-sales`} scope="col" className={`${reportHead} text-right`}>
                  売上（万円）
                </th>
                <th key={`${period}-profit`} scope="col" className={`${reportHead} text-right`}>
                  利益（万円）
                </th>
              </Fragment>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className={reportHead}>
                {row.department}
              </th>
              {periods.flatMap((period, index) => [
                <td key={`${period}-sales`} className={`${reportCell} text-right tabular-nums`}>
                  {row.sales[index].toLocaleString("ja-JP")}
                </td>,
                <td key={`${period}-profit`} className={`${reportCell} text-right tabular-nums`}>
                  {row.profit[index].toLocaleString("ja-JP")}
                </td>,
              ])}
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

const MultiHeaderTablePreview = () => (
  <TablePreviewFrame>
    <MultiHeaderTable
      periods={["2025年度", "2026年度"]}
      rows={[
        { id: "sales", department: "法人営業部", sales: [2400, 2860], profit: [480, 620] },
        { id: "product", department: "製品事業部", sales: [3600, 4100], profit: [720, 890] },
        { id: "support", department: "サービス部", sales: [1800, 2150], profit: [360, 450] },
      ]}
    />
  </TablePreviewFrame>
);

export { MultiHeaderTable };
export { MultiHeaderTablePreview as Example };
