"use client";

import { type ReactNode } from "react";

/**
 * 個人・会社情報票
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

function ProfileTable({
  name,
  sections,
}: {
  name: string;
  sections: readonly {
    title: string;
    fields: readonly {
      label: string;
      value: string;
    }[];
  }[];
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-5 text-left text-xl font-semibold">{name}</caption>
        {sections.map((section) => (
          <tbody key={section.title}>
            <tr>
              <th
                scope="rowgroup"
                colSpan={2}
                className={`${reportHead} border-t-2 bg-neutral-100`}
              >
                {section.title}
              </th>
            </tr>
            {section.fields.map((field) => (
              <tr key={field.label}>
                <th scope="row" className={`${reportHead} w-1/3`}>
                  {field.label}
                </th>
                <td className={reportCell}>{field.value}</td>
              </tr>
            ))}
          </tbody>
        ))}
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

const ProfileTablePreview = () => (
  <TablePreviewFrame>
    <ProfileTable
      name="取引先登録票"
      sections={[
        {
          title: "会社情報",
          fields: [
            { label: "法人名", value: "株式会社青山企画" },
            { label: "所在地", value: "東京都港区南青山2-2-2" },
            { label: "代表者", value: "青山 直樹" },
          ],
        },
        {
          title: "担当者情報",
          fields: [
            { label: "氏名", value: "山田 花子" },
            { label: "所属", value: "営業企画部" },
            { label: "連絡先", value: "hanako@example.com / 03-1234-5678" },
          ],
        },
      ]}
    />
  </TablePreviewFrame>
);

export { ProfileTable };
export { ProfileTablePreview as Example };
