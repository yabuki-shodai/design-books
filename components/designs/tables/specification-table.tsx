"use client";

import { type ReactNode } from "react";

/**
 * 製品仕様表
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function SpecificationTable({
  sections,
}: {
  sections: readonly {
    name: string;
    items: readonly {
      label: string;
      value: string;
    }[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto border border-neutral-300 bg-white">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">製品仕様</caption>
        {sections.map((section) => (
          <tbody key={section.name}>
            <tr>
              <th
                scope="rowgroup"
                colSpan={2}
                className="border-y border-neutral-300 bg-neutral-100 px-4 py-2 font-semibold"
              >
                {section.name}
              </th>
            </tr>
            {section.items.map((item) => (
              <tr key={item.label} className="border-t border-neutral-200">
                <th
                  scope="row"
                  className="w-1/3 min-w-28 bg-neutral-50 px-4 py-3 font-normal text-neutral-600"
                >
                  {item.label}
                </th>
                <td className="px-4 py-3">{item.value}</td>
              </tr>
            ))}
          </tbody>
        ))}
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

const SpecificationTablePreview = () => (
  <TablePreviewFrame>
    <SpecificationTable
      sections={[
        {
          name: "基本仕様",
          items: [
            { label: "製品名", value: "ノートPC N14" },
            { label: "プロセッサー", value: "8コア / 最大4.2GHz" },
            { label: "メモリ", value: "16GB" },
            { label: "ストレージ", value: "512GB SSD" },
          ],
        },
        {
          name: "外形・接続",
          items: [
            { label: "本体寸法", value: "幅310 × 奥行220 × 高さ16mm" },
            { label: "質量", value: "約1.3kg" },
            { label: "端子", value: "USB-C × 2、USB-A × 1、HDMI × 1" },
          ],
        },
      ]}
    />
  </TablePreviewFrame>
);

export { SpecificationTable };
export { SpecificationTablePreview as Example };
