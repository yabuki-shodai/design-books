"use client";

import { type ReactNode } from "react";

/**
 * 時間割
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

function Timetable({
  days,
  periods,
}: {
  days: readonly string[];
  periods: readonly {
    number: number;
    time: string;
    lessons: readonly {
      day: number;
      subject: string;
      room: string;
      rowSpan?: number;
    }[];
  }[];
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="sr-only">週間時間割</caption>
        <thead>
          <tr>
            <th scope="col" className={`${reportHead} w-24`}>
              時限
            </th>
            {days.map((day) => (
              <th key={day} scope="col" className={`${reportHead} text-center`}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {periods.map((period) => (
            <tr key={period.number}>
              <th scope="row" className={`${reportHead} text-center`}>
                {period.number}時限
                <span className="mt-1 block text-xs font-normal">{period.time}</span>
              </th>
              {period.lessons.map((lesson) => (
                <td
                  key={lesson.day}
                  rowSpan={lesson.rowSpan}
                  className={`${reportCell} text-center align-middle ${lesson.rowSpan ? "bg-blue-50 print:bg-white" : ""}`}
                >
                  <span>{lesson.subject}</span>
                  <span className="mt-2 block text-xs text-neutral-500">{lesson.room}</span>
                </td>
              ))}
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

const TimetablePreview = () => (
  <TablePreviewFrame>
    <Timetable
      days={["月曜日", "火曜日", "水曜日", "木曜日", "金曜日"]}
      periods={[
        {
          number: 1,
          time: "9:00〜9:50",
          lessons: [
            { day: 0, subject: "国語", room: "1年A組" },
            { day: 1, subject: "理科実験", room: "理科室", rowSpan: 2 },
            { day: 2, subject: "英語", room: "1年A組" },
            { day: 3, subject: "数学", room: "1年A組" },
            { day: 4, subject: "社会", room: "1年A組" },
          ],
        },
        {
          number: 2,
          time: "10:00〜10:50",
          lessons: [
            { day: 0, subject: "数学", room: "1年A組" },
            { day: 2, subject: "体育", room: "体育館" },
            { day: 3, subject: "英語", room: "1年A組" },
            { day: 4, subject: "国語", room: "1年A組" },
          ],
        },
        {
          number: 3,
          time: "11:00〜11:50",
          lessons: [
            { day: 0, subject: "美術", room: "美術室" },
            { day: 1, subject: "社会", room: "1年A組" },
            { day: 2, subject: "数学", room: "1年A組" },
            { day: 3, subject: "音楽", room: "音楽室" },
            { day: 4, subject: "英語", room: "1年A組" },
          ],
        },
      ]}
    />
  </TablePreviewFrame>
);

export { Timetable };
export { TimetablePreview as Example };
