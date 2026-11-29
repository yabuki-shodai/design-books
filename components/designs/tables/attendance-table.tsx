"use client";

import { type ReactNode } from "react";

/**
 * 勤怠表
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type AttendanceRow = {
  date: string;
  start: string;
  end: string;
  breakTime: string;
  hours: number;
  status: string;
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

function AttendanceTable({
  employee,
  month,
  rows,
}: {
  employee: string;
  month: string;
  rows: readonly AttendanceRow[];
}) {
  return (
    <ReportFrame>
      <table>
        <caption className="pb-5 text-left text-xl font-semibold">
          {month} 勤怠表<span className="ml-4 text-sm font-normal">{employee}</span>
        </caption>
        <thead>
          <tr>
            {["日付", "出勤", "退勤", "休憩", "実働時間", "残業時間", "区分"].map(
              (label, index) => (
                <th
                  key={label}
                  scope="col"
                  className={`${reportHead} ${index === 4 || index === 5 ? "text-right" : ""}`}
                >
                  {label}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.date}>
              <th scope="row" className={`${reportCell} text-left font-normal`}>
                {row.date}
              </th>
              <td className={reportCell}>{row.start}</td>
              <td className={reportCell}>{row.end}</td>
              <td className={reportCell}>{row.breakTime}</td>
              <td className={`${reportCell} text-right tabular-nums`}>{row.hours.toFixed(1)}</td>
              <td className={`${reportCell} text-right tabular-nums`}>
                {Math.max(0, row.hours - 8).toFixed(1)}
              </td>
              <td className={reportCell}>{row.status}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={4} className={`${reportHead} text-right`}>
              合計
            </th>
            <td className={`${reportCell} text-right font-semibold tabular-nums`}>
              {rows.reduce((sum, row) => sum + row.hours, 0).toFixed(1)}
            </td>
            <td className={`${reportCell} text-right font-semibold tabular-nums`}>
              {rows.reduce((sum, row) => sum + Math.max(0, row.hours - 8), 0).toFixed(1)}
            </td>
            <td className={reportCell}>時間</td>
          </tr>
        </tfoot>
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

const AttendanceTablePreview = () => (
  <TablePreviewFrame>
    <AttendanceTable
      employee="佐藤 健"
      month="2026年11月"
      rows={[
        {
          date: "11/2（月）",
          start: "09:00",
          end: "18:00",
          breakTime: "1:00",
          hours: 8,
          status: "通常",
        },
        { date: "11/3（火）", start: "—", end: "—", breakTime: "—", hours: 0, status: "祝日" },
        {
          date: "11/4（水）",
          start: "09:00",
          end: "19:00",
          breakTime: "1:00",
          hours: 9,
          status: "通常",
        },
        {
          date: "11/5（木）",
          start: "09:00",
          end: "18:30",
          breakTime: "1:00",
          hours: 8.5,
          status: "通常",
        },
        { date: "11/6（金）", start: "—", end: "—", breakTime: "—", hours: 0, status: "有給休暇" },
      ]}
    />
  </TablePreviewFrame>
);

export { AttendanceTable };
export type { AttendanceRow };
export { AttendanceTablePreview as Example };
