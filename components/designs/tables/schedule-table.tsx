export function ScheduleTable({
  dates,
  rows,
}: {
  dates: readonly string[];
  rows: readonly { id: string; task: string; owner: string; days: readonly string[] }[];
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
