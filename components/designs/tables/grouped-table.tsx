"use client";

import { type ReactNode } from "react";

/**
 * グループ化テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function GroupedTable({
  groups,
}: {
  groups: readonly {
    name: string;
    rows: readonly {
      id: string;
      name: string;
      role: string;
      hours: number;
    }[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <caption className="sr-only">部署別の稼働時間</caption>
        <thead>
          <tr>
            <th scope="col" className="p-4 font-medium">
              氏名
            </th>
            <th scope="col" className="p-4 font-medium">
              担当
            </th>
            <th scope="col" className="p-4 text-right font-medium">
              稼働時間
            </th>
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.name}>
            <tr>
              <th
                scope="rowgroup"
                colSpan={3}
                className="border-y border-neutral-200 bg-neutral-100 px-4 py-2 font-medium"
              >
                {group.name}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.id} className="border-b border-neutral-100">
                <th scope="row" className="p-4 font-normal">
                  {row.name}
                </th>
                <td className="p-4 text-neutral-600">{row.role}</td>
                <td className="p-4 text-right tabular-nums">{row.hours}時間</td>
              </tr>
            ))}
            <tr className="border-t border-neutral-200">
              <th scope="row" colSpan={2} className="px-4 py-2 text-right font-medium">
                部署合計
              </th>
              <td className="px-4 py-2 text-right font-medium tabular-nums">
                {group.rows.reduce((sum, row) => sum + row.hours, 0)}時間
              </td>
            </tr>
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

const GroupedTablePreview = () => (
  <TablePreviewFrame>
    <GroupedTable
      groups={[
        {
          name: "営業部",
          rows: [
            { id: "g1", name: "山田 花子", role: "法人営業", hours: 160 },
            { id: "g2", name: "伊藤 彩", role: "営業企画", hours: 152 },
          ],
        },
        {
          name: "開発部",
          rows: [
            { id: "g3", name: "佐藤 健", role: "フロントエンド", hours: 168 },
            { id: "g4", name: "田中 直樹", role: "バックエンド", hours: 160 },
          ],
        },
      ]}
    />
  </TablePreviewFrame>
);

export { GroupedTable };
export { GroupedTablePreview as Example };
