"use client";

import { type ReactNode } from "react";

/**
 * 報告書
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

function ReportTable({
  data,
}: {
  data: {
    title: string;
    date: string;
    author: string;
    department: string;
    subject: string;
    summary: string;
    details: string;
    actions: readonly {
      date: string;
      task: string;
      owner: string;
    }[];
  };
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-center text-xl font-semibold tracking-widest">
          {data.title}
        </caption>
        <tbody>
          <tr>
            <th scope="row" className={`${reportHead} w-24`}>
              報告日
            </th>
            <td className={reportCell}>{data.date}</td>
            <th scope="row" className={`${reportHead} w-24`}>
              報告者
            </th>
            <td className={reportCell}>{data.author}</td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              所属
            </th>
            <td colSpan={3} className={reportCell}>
              {data.department}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              件名
            </th>
            <td colSpan={3} className={reportCell}>
              {data.subject}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              概要
            </th>
            <td colSpan={3} className={`${reportCell} leading-7`}>
              {data.summary}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              詳細
            </th>
            <td colSpan={3} className={`${reportCell} h-24 whitespace-pre-line leading-7`}>
              {data.details}
            </td>
          </tr>
          <tr>
            <th scope="colgroup" colSpan={4} className={`${reportHead} bg-neutral-100`}>
              今後の対応
            </th>
          </tr>
          <tr>
            <th scope="col" className={reportHead}>
              期限
            </th>
            <th scope="col" colSpan={2} className={reportHead}>
              対応内容
            </th>
            <th scope="col" className={reportHead}>
              担当者
            </th>
          </tr>
          {data.actions.map((action, index) => (
            <tr key={index}>
              <td className={reportCell}>{action.date}</td>
              <td colSpan={2} className={reportCell}>
                {action.task}
              </td>
              <td className={reportCell}>{action.owner}</td>
            </tr>
          ))}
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

const ReportTablePreview = () => (
  <TablePreviewFrame>
    <ReportTable
      data={{
        title: "業務報告書",
        date: "2026年11月25日",
        author: "鈴木 美咲",
        department: "カスタマーサポート部",
        subject: "予約機能リニューアル後の対応状況",
        summary: "公開後1週間の問い合わせ状況と改善事項について報告します。",
        details:
          "問い合わせ件数：18件\n主な内容：予約日時の変更方法、通知メールの設定\nすべての問い合わせに当日中に回答済みです。",
        actions: [
          { date: "11月27日", task: "ヘルプページに操作手順を追記", owner: "鈴木 美咲" },
          { date: "11月30日", task: "通知設定画面の文言を修正", owner: "佐藤 健" },
        ],
      }}
    />
  </TablePreviewFrame>
);

export { ReportTable };
export { ReportTablePreview as Example };
