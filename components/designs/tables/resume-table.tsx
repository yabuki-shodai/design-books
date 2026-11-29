"use client";

import { type ReactNode } from "react";

/**
 * 履歴書
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type ResumeData = {
  name: string;
  kana: string;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  history: readonly {
    date: string;
    description: string;
  }[];
  qualifications: string;
  motivation: string;
};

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

function ResumeTable({ data }: { data: ResumeData }) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-left text-2xl font-semibold tracking-[0.4em]">履歴書</caption>
        <colgroup>
          <col className="w-24" />
          <col />
          <col className="w-24" />
          <col className="w-28" />
        </colgroup>
        <tbody>
          <tr>
            <th scope="row" className={reportHead}>
              ふりがな
            </th>
            <td colSpan={2} className={reportCell}>
              {data.kana}
            </td>
            <td rowSpan={3} className={`${reportCell} text-center align-middle`}>
              <div className="mx-auto flex aspect-[3/4] max-w-20 items-center justify-center border border-dashed border-neutral-300 text-xs text-neutral-400">
                写真
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              氏名
            </th>
            <td colSpan={2} className={`${reportCell} text-xl`}>
              {data.name}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              生年月日
            </th>
            <td colSpan={2} className={reportCell}>
              {data.birthDate}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              住所
            </th>
            <td colSpan={3} className={reportCell}>
              {data.address}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              電話番号
            </th>
            <td className={reportCell}>{data.phone}</td>
            <th scope="row" className={reportHead}>
              メール
            </th>
            <td className={reportCell}>{data.email}</td>
          </tr>
          <tr>
            <th scope="col" className={reportHead}>
              年月
            </th>
            <th scope="col" colSpan={3} className={reportHead}>
              学歴・職歴
            </th>
          </tr>
          {data.history.map((row, index) => (
            <tr key={index}>
              <th scope="row" className={`${reportCell} font-normal`}>
                {row.date}
              </th>
              <td colSpan={3} className={reportCell}>
                {row.description}
              </td>
            </tr>
          ))}
          <tr>
            <th scope="row" className={reportHead}>
              資格・免許
            </th>
            <td colSpan={3} className={reportCell}>
              {data.qualifications}
            </td>
          </tr>
          <tr>
            <th scope="row" className={reportHead}>
              志望動機
            </th>
            <td colSpan={3} className={`${reportCell} h-24 leading-7`}>
              {data.motivation}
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

const ResumeTablePreview = () => (
  <TablePreviewFrame>
    <ResumeTable
      data={{
        name: "山田 花子",
        kana: "やまだ はなこ",
        birthDate: "1997年5月12日",
        address: "〒100-0001 東京都千代田区千代田1-1",
        phone: "090-1234-5678",
        email: "hanako@example.com",
        history: [
          { date: "2016年4月", description: "東京情報大学 情報学部 入学" },
          { date: "2020年3月", description: "東京情報大学 情報学部 卒業" },
          { date: "2020年4月", description: "株式会社みどりデザイン 入社" },
          { date: "現在", description: "Webサービスの設計・開発に従事" },
        ],
        qualifications: "基本情報技術者試験 合格",
        motivation: "利用者にとって使いやすいサービスの設計と改善に携わりたいと考えています。",
      }}
    />
  </TablePreviewFrame>
);

export { ResumeTable };
export type { ResumeData };
export { ResumeTablePreview as Example };
