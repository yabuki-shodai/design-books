"use client";

import { type ReactNode } from "react";

/**
 * 申請書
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

function ApplicationTable({
  data,
}: {
  data: {
    number: string;
    date: string;
    name: string;
    department: string;
    type: string;
    period: string;
    reason: string;
    approvers: readonly string[];
  };
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-center text-xl font-semibold tracking-widest">
          休暇申請書
        </caption>
        <tbody>
          <tr>
            <th scope="row" className={`${reportHead} w-28`}>
              申請番号
            </th>
            <td className={reportCell}>{data.number}</td>
            <th scope="row" className={`${reportHead} w-28`}>
              申請日
            </th>
            <td className={reportCell}>{data.date}</td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              所属
            </th>
            <td className={reportCell}>{data.department}</td>
            <th scope="row" className={reportHead}>
              申請者
            </th>
            <td className={reportCell}>{data.name}</td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              休暇区分
            </th>
            <td colSpan={3} className={reportCell}>
              {data.type}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              取得期間
            </th>
            <td colSpan={3} className={reportCell}>
              {data.period}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              申請理由
            </th>
            <td colSpan={3} className={`${reportCell} h-28 leading-7`}>
              {data.reason}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              承認欄
            </th>
            <td colSpan={3} className={reportCell}>
              <div className="grid grid-cols-3 divide-x divide-neutral-300">
                {data.approvers.map((name) => (
                  <div key={name} className="min-h-20 px-3 text-center text-xs">
                    {name}
                  </div>
                ))}
              </div>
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

const ApplicationTablePreview = () => (
  <TablePreviewFrame>
    <ApplicationTable
      data={{
        number: "LE-2026-0112",
        date: "2026年11月25日",
        name: "佐藤 健",
        department: "開発部",
        type: "年次有給休暇",
        period: "2026年12月7日〜2026年12月8日（2日間）",
        reason: "私用のため。担当業務の引き継ぎは12月4日までに完了します。",
        approvers: ["所属長", "部門長", "人事担当"],
      }}
    />
  </TablePreviewFrame>
);

export { ApplicationTable };
export { ApplicationTablePreview as Example };
