"use client";

import { type ReactNode } from "react";

/**
 * 料金プラン比較表
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type PricingPlan = {
  name: string;
  price: number;
  recommended?: boolean;
};

function PricingTable({
  plans,
  features,
}: {
  plans: readonly PricingPlan[];
  features: readonly {
    name: string;
    values: readonly string[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[40rem] text-sm">
        <caption className="sr-only">月額料金プラン比較</caption>
        <thead>
          <tr>
            <th scope="col" className="p-5 text-left font-medium text-neutral-500">
              プラン
            </th>
            {plans.map((plan) => (
              <th
                key={plan.name}
                scope="col"
                className={`p-5 text-right ${plan.recommended ? "bg-blue-50 text-blue-900" : ""}`}
              >
                {plan.name}
                {plan.recommended && <span className="ml-2 text-xs font-normal">おすすめ</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-y border-neutral-200">
            <th scope="row" className="p-5 text-left font-medium">
              月額料金
            </th>
            {plans.map((plan) => (
              <td
                key={plan.name}
                className={`p-5 text-right text-2xl font-semibold tabular-nums ${plan.recommended ? "bg-blue-50" : ""}`}
              >
                ¥{plan.price.toLocaleString("ja-JP")}
              </td>
            ))}
          </tr>
          {features.map((feature) => (
            <tr key={feature.name} className="border-b border-neutral-100">
              <th scope="row" className="p-4 text-left font-normal text-neutral-600">
                {feature.name}
              </th>
              {plans.map((plan, index) => (
                <td
                  key={plan.name}
                  className={`p-4 text-right ${plan.recommended ? "bg-blue-50" : ""}`}
                >
                  {feature.values[index] ?? "—"}
                </td>
              ))}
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

const PricingTablePreview = () => (
  <TablePreviewFrame>
    <PricingTable
      plans={[
        { name: "ライト", price: 1980 },
        { name: "スタンダード", price: 4980, recommended: true },
        { name: "ビジネス", price: 9800 },
      ]}
      features={[
        { name: "利用人数", values: ["3名", "10名", "無制限"] },
        { name: "保存容量", values: ["5GB", "50GB", "200GB"] },
        { name: "サポート", values: ["メール", "メール・チャット", "専任担当者"] },
      ]}
    />
  </TablePreviewFrame>
);

export { PricingTable };
export type { PricingPlan };
export { PricingTablePreview as Example };
