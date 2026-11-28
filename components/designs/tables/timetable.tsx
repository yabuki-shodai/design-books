import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function Timetable({
  days,
  periods,
}: {
  days: readonly string[];
  periods: readonly {
    number: number;
    time: string;
    lessons: readonly { day: number; subject: string; room: string; rowSpan?: number }[];
  }[];
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="sr-only">週間時間割</caption>
        <thead>
          <tr>
            <th scope="col" className={`${head} w-24`}>
              時限
            </th>
            {days.map((day) => (
              <th key={day} scope="col" className={`${head} text-center`}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {periods.map((period) => (
            <tr key={period.number}>
              <th scope="row" className={`${head} text-center`}>
                {period.number}時限
                <span className="mt-1 block text-xs font-normal">{period.time}</span>
              </th>
              {period.lessons.map((lesson) => (
                <td
                  key={lesson.day}
                  rowSpan={lesson.rowSpan}
                  className={`${cell} text-center align-middle ${lesson.rowSpan ? "bg-blue-50 print:bg-white" : ""}`}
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
