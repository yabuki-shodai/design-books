"use client";

import { type ReactNode } from "react";

/**
 * レスポンシブテーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function ResponsiveTable({
  rows,
}: {
  rows: readonly {
    id: string;
    name: string;
    email: string;
    department: string;
    amount: number;
  }[];
}) {
  const labels = ["氏名", "メールアドレス", "部署", "月額費用"];
  return (
    <div className="w-full md:overflow-x-auto md:rounded-lg md:border md:border-neutral-200">
      <table role="table" className="block w-full text-sm md:table">
        <caption className="sr-only">利用者情報</caption>
        <thead
          role="rowgroup"
          className="sr-only bg-neutral-50 md:not-sr-only md:table-header-group"
        >
          <tr role="row">
            {labels.map((label, index) => (
              <th
                key={label}
                role="columnheader"
                scope="col"
                className={`p-4 font-medium ${index === 3 ? "text-right" : "text-left"}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="grid gap-4 md:table-row-group">
          {rows.map((row) => (
            <tr
              role="row"
              key={row.id}
              className="block rounded-lg border border-neutral-200 bg-white p-4 md:table-row md:rounded-none md:border-x-0 md:border-b-0 md:border-t md:p-0"
            >
              {[row.name, row.email, row.department, `¥${row.amount.toLocaleString("ja-JP")}`].map(
                (value, index) => {
                  const Cell = index === 0 ? "th" : "td";
                  return (
                    <Cell
                      key={labels[index]}
                      role={index === 0 ? "rowheader" : "cell"}
                      scope={index === 0 ? "row" : undefined}
                      className={`flex min-w-0 justify-between gap-4 py-2 text-left font-normal md:table-cell md:p-4 ${index === 3 ? "md:text-right tabular-nums" : ""}`}
                    >
                      <span aria-hidden="true" className="shrink-0 text-neutral-500 md:hidden">
                        {labels[index]}
                      </span>
                      <span className="min-w-0 break-words text-right md:text-inherit">
                        {value}
                      </span>
                    </Cell>
                  );
                },
              )}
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

type SampleTableRow = {
  id: string;
  name: string;
  department: string;
  amount: number;
  updatedAt: string;
  email: string;
};

const sampleRows: SampleTableRow[] = [
  {
    id: "u1",
    name: "山田 花子",
    department: "営業部",
    amount: 12800,
    updatedAt: "2026/11/25",
    email: "hanako.yamada@example.com",
  },
  {
    id: "u2",
    name: "佐藤 健",
    department: "開発部",
    amount: 8400,
    updatedAt: "2026/11/24",
    email: "ken.sato@example.com",
  },
  {
    id: "u3",
    name: "鈴木 美咲",
    department: "総務部",
    amount: 15600,
    updatedAt: "2026/11/23",
    email: "misaki.suzuki@example.com",
  },
  {
    id: "u4",
    name: "田中 直樹",
    department: "開発部",
    amount: 7200,
    updatedAt: "2026/11/22",
    email: "naoki.tanaka@example.com",
  },
  {
    id: "u5",
    name: "伊藤 彩",
    department: "営業部",
    amount: 9600,
    updatedAt: "2026/11/21",
    email: "aya.ito@example.com",
  },
  {
    id: "u6",
    name: "渡辺 翔",
    department: "総務部",
    amount: 4800,
    updatedAt: "2026/11/20",
    email: "sho.watanabe@example.com",
  },
  {
    id: "u7",
    name: "中村 優子",
    department: "営業部",
    amount: 18000,
    updatedAt: "2026/11/19",
    email: "yuko.nakamura@example.com",
  },
  {
    id: "u8",
    name: "小林 大輔",
    department: "開発部",
    amount: 11200,
    updatedAt: "2026/11/18",
    email: "daisuke.kobayashi@example.com",
  },
  {
    id: "u9",
    name: "加藤 真央",
    department: "総務部",
    amount: 6400,
    updatedAt: "2026/11/17",
    email: "mao.kato@example.com",
  },
  {
    id: "u10",
    name: "吉田 裕介",
    department: "営業部",
    amount: 13600,
    updatedAt: "2026/11/16",
    email: "yusuke.yoshida@example.com",
  },
  {
    id: "u11",
    name: "山本 沙織",
    department: "開発部",
    amount: 8800,
    updatedAt: "2026/11/15",
    email: "saori.yamamoto@example.com",
  },
  {
    id: "u12",
    name: "松本 航",
    department: "総務部",
    amount: 5200,
    updatedAt: "2026/11/14",
    email: "wataru.matsumoto@example.com",
  },
];

const ResponsiveTablePreview = () => (
  <TablePreviewFrame>
    <ResponsiveTable rows={sampleRows.slice(0, 4)} />
  </TablePreviewFrame>
);

export { ResponsiveTable };
export { ResponsiveTablePreview as Example };
