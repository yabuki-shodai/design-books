import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export type BillingDocument = {
  number: string;
  date: string;
  recipient: string;
  issuer: string;
  issuerAddress: string;
  note: string;
  items: readonly { id: string; name: string; quantity: number; unitPrice: number }[];
  taxRate?: number;
};
const yen = (value: number) => `¥${value.toLocaleString("ja-JP")}`;

export function BillingTable({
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
            <th scope="col" className={head}>
              品目
            </th>
            <th scope="col" className={`${head} text-right`}>
              数量
            </th>
            <th scope="col" className={`${head} text-right`}>
              単価
            </th>
            <th scope="col" className={`${head} text-right`}>
              金額
            </th>
          </tr>
        </thead>
        <tbody>
          {document.items.map((item) => (
            <tr key={item.id}>
              <th scope="row" className={`${cell} text-left font-normal`}>
                {item.name}
              </th>
              <td className={`${cell} text-right tabular-nums`}>{item.quantity}</td>
              <td className={`${cell} text-right tabular-nums`}>{yen(item.unitPrice)}</td>
              <td className={`${cell} text-right tabular-nums`}>
                {yen(item.quantity * item.unitPrice)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={3} className={`${head} text-right`}>
              小計
            </th>
            <td className={`${cell} text-right tabular-nums`}>{yen(subtotal)}</td>
          </tr>
          <tr>
            <th scope="row" colSpan={3} className={`${head} text-right`}>
              消費税（{Math.round(rate * 100)}%）
            </th>
            <td className={`${cell} text-right tabular-nums`}>{yen(tax)}</td>
          </tr>
          <tr>
            <th scope="row" colSpan={3} className={`${head} text-right`}>
              合計
            </th>
            <td className={`${cell} text-right font-semibold tabular-nums`}>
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
