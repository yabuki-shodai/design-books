"use client";

import { type ReactNode } from "react";

/**
 * 点検・検査表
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

function InspectionTable({
  date,
  inspector,
  rows,
}: {
  date: string;
  inspector: string;
  rows: readonly {
    id: string;
    category: string;
    item: string;
    standard: string;
    result: "良好" | "要対応";
    note: string;
  }[];
}) {
  return (
    <ReportFrame>
      <table>
        <caption className="pb-5 text-left text-xl font-semibold">設備点検表</caption>
        <thead>
          <tr>
            <th scope="row" className={reportHead}>
              点検日
            </th>
            <td colSpan={2} className={reportCell}>
              {date}
            </td>
            <th scope="row" className={reportHead}>
              担当
            </th>
            <td className={reportCell}>{inspector}</td>
          </tr>
          <tr>
            {["区分", "点検項目", "判定基準", "結果", "備考"].map((label) => (
              <th key={label} scope="col" className={reportHead}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className={reportCell}>{row.category}</td>
              <th scope="row" className={`${reportCell} text-left font-normal`}>
                {row.item}
              </th>
              <td className={reportCell}>{row.standard}</td>
              <td
                className={`${reportCell} whitespace-nowrap ${row.result === "要対応" ? "font-semibold text-red-700" : "text-emerald-700"}`}
              >
                {row.result}
              </td>
              <td className={reportCell}>{row.note || "—"}</td>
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

const InspectionTablePreview = () => (
  <TablePreviewFrame>
    <InspectionTable
      date="2026年11月25日"
      inspector="田中 直樹"
      rows={[
        {
          id: "i1",
          category: "防災",
          item: "消火器",
          standard: "設置場所・使用期限に問題なし",
          result: "良好",
          note: "",
        },
        {
          id: "i2",
          category: "防災",
          item: "非常口",
          standard: "避難経路に障害物なし",
          result: "良好",
          note: "",
        },
        {
          id: "i3",
          category: "設備",
          item: "照明",
          standard: "全箇所点灯・ちらつきなし",
          result: "要対応",
          note: "会議室Bの蛍光灯交換",
        },
        {
          id: "i4",
          category: "設備",
          item: "空調",
          standard: "異音・水漏れなし",
          result: "良好",
          note: "",
        },
      ]}
    />
  </TablePreviewFrame>
);

export { InspectionTable };
export { InspectionTablePreview as Example };
