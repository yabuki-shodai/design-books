"use client";

import { type ReactNode } from "react";

/**
 * 見積書
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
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

function QuotationTable({ document }: { document: BillingDocument }) {
  return <BillingTable document={document} kind="見積書" />;
}

function TablePreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-8 print:max-w-none print:p-0">
      {children}
    </div>
  );
}

const billingDocument: BillingDocument = {
  number: "2026-1125-001",
  date: "2026年11月25日",
  recipient: "株式会社青山企画",
  issuer: "株式会社みどりデザイン",
  issuerAddress: "東京都千代田区丸の内1-1-1",
  note: "お支払期限：2026年12月25日\n振込先：サンプル銀行 丸の内支店 普通 1234567",
  items: [
    { id: "design", name: "Webサイト画面設計", quantity: 1, unitPrice: 180000 },
    { id: "build", name: "フロントエンド実装", quantity: 5, unitPrice: 40000 },
    { id: "support", name: "公開サポート", quantity: 1, unitPrice: 20000 },
  ],
};

const QuotationTablePreview = () => (
  <TablePreviewFrame>
    <QuotationTable
      document={{
        ...billingDocument,
        note: "見積有効期限：発行日から30日間\n納期：ご発注から約6週間",
      }}
    />
  </TablePreviewFrame>
);

export { QuotationTable };
export { QuotationTablePreview as Example };
