"use client";

import { type ReactNode } from "react";

/**
 * 領収書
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

function ReceiptTable({
  data,
}: {
  data: {
    number: string;
    date: string;
    recipient: string;
    amount: number;
    purpose: string;
    issuer: string;
    address: string;
  };
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-center text-2xl font-semibold tracking-[0.5em]">
          領収書
        </caption>
        <tbody>
          <tr>
            <th scope="row" className={`${reportHead} w-28`}>
              宛名
            </th>
            <td colSpan={2} className={`${reportCell} text-lg`}>
              {data.recipient} 様
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              領収金額
            </th>
            <td
              colSpan={2}
              className={`${reportCell} border-b-2 py-6 text-right text-3xl font-semibold tabular-nums`}
            >
              ¥{data.amount.toLocaleString("ja-JP")}−
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              但し書き
            </th>
            <td colSpan={2} className={reportCell}>
              {data.purpose}として、上記金額を領収いたしました。
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              発行日
            </th>
            <td className={reportCell}>{data.date}</td>
            <td rowSpan={3} className={`${reportCell} w-28 align-middle`}>
              <div className="mx-auto flex h-20 w-16 items-center justify-center border border-dashed border-neutral-300 text-xs text-neutral-400">
                収入印紙
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              領収書番号
            </th>
            <td className={reportCell}>{data.number}</td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              発行者
            </th>
            <td className={`${reportCell} leading-7`}>
              {data.issuer}
              <br />
              {data.address}
            </td>
          </tr>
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

const ReceiptTablePreview = () => (
  <TablePreviewFrame>
    <ReceiptTable
      data={{
        number: "RC-2026-0048",
        date: "2026年11月25日",
        recipient: "株式会社青山企画",
        amount: 33000,
        purpose: "デザイン研修参加費",
        issuer: "株式会社みどりデザイン",
        address: "東京都千代田区丸の内1-1-1",
      }}
    />
  </TablePreviewFrame>
);

export { ReceiptTable };
export { ReceiptTablePreview as Example };
