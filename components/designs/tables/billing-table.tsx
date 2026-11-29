"use client";

import { type ReactNode } from "react";

/**
 * billing-table.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type BillingDocument = {
  number: string;
  date: string;
  recipient: string;
  issuer: string;
  issuerAddress: string;
  note: string;
  items: readonly {
    id: string;
    name: string;
    quantity: number;
    unitPrice: number;
  }[];
  taxRate?: number;
};

function ReportFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-4xl overflow-x-auto border border-neutral-200 bg-white p-4 text-sm text-neutral-900 sm:p-8 print:max-w-none print:overflow-visible print:border-0 print:p-0 print:text-[10pt] [&_table]:w-full [&_table]:min-w-[36rem] [&_table]:border-collapse print:[&_table]:min-w-0 [&_tr]:break-inside-avoid">
      {children}
    </div>
  );
}

const yen = (value: number) => `¥${value.toLocaleString("ja-JP")}`;

const reportCell =
  "border border-neutral-400 px-3 py-3 align-top break-words print:px-2 print:py-2";

const reportHead = `${reportCell} bg-neutral-50 text-left font-medium print:bg-white`;

function BillingTable({
  document,
  kind,
}: {
  document: BillingDocument;
  kind: "見積書" | "請求書";
}) {
  const subtotal = document.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const rate = document.taxRate ?? 0.1;
  const tax = Math.floor(subtotal * rate);
  return (
    <ReportFrame>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-[0.3em]">{kind}</h2>
          <p className="mt-6 border-b border-neutral-400 pb-2 text-lg">{document.recipient} 御中</p>
        </div>
        <div className="space-y-1 text-right text-xs leading-6">
          <p>No. {document.number}</p>
          <p>発行日：{document.date}</p>
          <p className="pt-3 font-semibold">{document.issuer}</p>
          <p>{document.issuerAddress}</p>
        </div>
      </div>
      <div className="mb-6 flex items-center justify-between border-y-2 border-neutral-800 py-4">
        <span>合計金額（税込）</span>
        <span className="text-2xl font-semibold tabular-nums">{yen(subtotal + tax)}</span>
      </div>
      <table>
        <caption className="sr-only">{kind}明細</caption>
        <thead>
          <tr>
            <th scope="col" className={reportHead}>
              品目
            </th>
            <th scope="col" className={`${reportHead} text-right`}>
              数量
            </th>
            <th scope="col" className={`${reportHead} text-right`}>
              単価
            </th>
            <th scope="col" className={`${reportHead} text-right`}>
              金額
            </th>
          </tr>
        </thead>
        <tbody>
          {document.items.map((item) => (
            <tr key={item.id}>
              <th scope="row" className={`${reportCell} text-left font-normal`}>
                {item.name}
              </th>
              <td className={`${reportCell} text-right tabular-nums`}>{item.quantity}</td>
              <td className={`${reportCell} text-right tabular-nums`}>{yen(item.unitPrice)}</td>
              <td className={`${reportCell} text-right tabular-nums`}>
                {yen(item.quantity * item.unitPrice)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={3} className={`${reportHead} text-right`}>
              小計
            </th>
            <td className={`${reportCell} text-right tabular-nums`}>{yen(subtotal)}</td>
          </tr>
          <tr>
            <th scope="row" colSpan={3} className={`${reportHead} text-right`}>
              消費税（{Math.round(rate * 100)}%）
            </th>
            <td className={`${reportCell} text-right tabular-nums`}>{yen(tax)}</td>
          </tr>
          <tr>
            <th scope="row" colSpan={3} className={`${reportHead} text-right`}>
              合計
            </th>
            <td className={`${reportCell} text-right font-semibold tabular-nums`}>
              {yen(subtotal + tax)}
            </td>
          </tr>
        </tfoot>
      </table>
      <p className="mt-6 whitespace-pre-line border border-neutral-300 p-4 text-xs leading-6">
        {document.note}
      </p>
    </ReportFrame>
  );
}

export { BillingTable };
export type { BillingDocument };
