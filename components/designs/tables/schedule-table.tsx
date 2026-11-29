"use client";

import { type ReactNode } from "react";

/**
 * スケジュールテーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function ScheduleTable({
  dates,
  rows,
}: {
  dates: readonly string[];
  rows: readonly {
    id: string;
    task: string;
    owner: string;
    days: readonly string[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[48rem] table-fixed border-collapse text-sm">
        <caption className="sr-only">週間作業スケジュール</caption>
        <thead className="bg-neutral-50">
          <tr>
            <th scope="col" className="w-40 border-b border-neutral-200 p-3 text-left">
              作業・担当
            </th>
            {dates.map((date) => (
              <th
                key={date}
                scope="col"
                className="border-b border-l border-neutral-200 p-3 font-medium"
              >
                {date}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className="border-b border-neutral-200 p-3 text-left font-medium">
                {row.task}
                <span className="mt-1 block text-xs font-normal text-neutral-500">{row.owner}</span>
              </th>
              {dates.map((date, index) => (
                <td key={date} className="border-b border-l border-neutral-200 p-2 text-center">
                  {row.days[index] && (
                    <span className="block rounded bg-blue-50 px-2 py-3 text-xs text-blue-900">
                      {row.days[index]}
                    </span>
                  )}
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

const ScheduleTablePreview = () => (
  <TablePreviewFrame>
    <ScheduleTable
      dates={["11/23（月）", "11/24（火）", "11/25（水）", "11/26（木）", "11/27（金）"]}
      rows={[
        {
          id: "s1",
          task: "画面設計",
          owner: "山田 花子",
          days: ["設計", "設計", "レビュー", "", ""],
        },
        {
          id: "s2",
          task: "フロントエンド実装",
          owner: "佐藤 健",
          days: ["", "", "実装", "実装", "確認"],
        },
        { id: "s3", task: "受け入れ確認", owner: "鈴木 美咲", days: ["", "", "", "準備", "実施"] },
      ]}
    />
  </TablePreviewFrame>
);

export { ScheduleTable };
export { ScheduleTablePreview as Example };
