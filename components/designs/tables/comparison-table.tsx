"use client";

import { type ReactNode } from "react";

/**
 * サービス比較表
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function ComparisonTable({
  services,
  features,
}: {
  services: readonly string[];
  features: readonly {
    name: string;
    values: readonly ReactNode[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200">
      <table className="w-full min-w-[36rem] text-sm">
        <caption className="sr-only">サービス機能比較</caption>
        <thead className="bg-neutral-900 text-white">
          <tr>
            <th scope="col" className="p-4 text-left font-medium">
              機能
            </th>
            {services.map((name) => (
              <th key={name} scope="col" className="p-4 font-medium">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr key={feature.name} className="border-t border-neutral-200">
              <th scope="row" className="bg-neutral-50 p-4 text-left font-medium">
                {feature.name}
              </th>
              {services.map((name, index) => (
                <td key={name} className="p-4 text-center text-neutral-700">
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

const ComparisonTablePreview = () => (
  <TablePreviewFrame>
    <ComparisonTable
      services={["予約ノート", "受付クラウド", "店舗マネージャー"]}
      features={[
        { name: "オンライン予約", values: ["対応", "対応", "対応"] },
        { name: "スタッフ別の予約", values: ["対応", "上位プランのみ", "対応"] },
        { name: "LINE通知", values: ["対応", "—", "オプション"] },
        { name: "データ出力", values: ["CSV・Excel", "CSV", "CSV"] },
      ]}
    />
  </TablePreviewFrame>
);

export { ComparisonTable };
export { ComparisonTablePreview as Example };
