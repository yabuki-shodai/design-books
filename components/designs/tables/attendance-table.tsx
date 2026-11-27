import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export type AttendanceRow = {
  date: string;
  start: string;
  end: string;
  breakTime: string;
  hours: number;
  status: string;
};

export function AttendanceTable({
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
                  className={`${head} ${index === 4 || index === 5 ? "text-right" : ""}`}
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
              <th scope="row" className={`${cell} text-left font-normal`}>
                {row.date}
              </th>
              <td className={cell}>{row.start}</td>
              <td className={cell}>{row.end}</td>
              <td className={cell}>{row.breakTime}</td>
              <td className={`${cell} text-right tabular-nums`}>{row.hours.toFixed(1)}</td>
              <td className={`${cell} text-right tabular-nums`}>
                {Math.max(0, row.hours - 8).toFixed(1)}
              </td>
              <td className={cell}>{row.status}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={4} className={`${head} text-right`}>
              合計
            </th>
            <td className={`${cell} text-right font-semibold tabular-nums`}>
              {rows.reduce((sum, row) => sum + row.hours, 0).toFixed(1)}
            </td>
            <td className={`${cell} text-right font-semibold tabular-nums`}>
              {rows.reduce((sum, row) => sum + Math.max(0, row.hours - 8), 0).toFixed(1)}
            </td>
            <td className={cell}>時間</td>
          </tr>
        </tfoot>
      </table>
    </ReportFrame>
  );
}
