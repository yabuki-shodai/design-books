export function GroupedTable({
  groups,
}: {
  groups: readonly {
    name: string;
    rows: readonly { id: string; name: string; role: string; hours: number }[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <caption className="sr-only">部署別の稼働時間</caption>
        <thead>
          <tr>
            <th scope="col" className="p-4 font-medium">
              氏名
            </th>
            <th scope="col" className="p-4 font-medium">
              担当
            </th>
            <th scope="col" className="p-4 text-right font-medium">
              稼働時間
            </th>
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.name}>
            <tr>
              <th
                scope="rowgroup"
                colSpan={3}
                className="border-y border-neutral-200 bg-neutral-100 px-4 py-2 font-medium"
              >
                {group.name}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.id} className="border-b border-neutral-100">
                <th scope="row" className="p-4 font-normal">
                  {row.name}
                </th>
                <td className="p-4 text-neutral-600">{row.role}</td>
                <td className="p-4 text-right tabular-nums">{row.hours}時間</td>
              </tr>
            ))}
            <tr className="border-t border-neutral-200">
              <th scope="row" colSpan={2} className="px-4 py-2 text-right font-medium">
                部署合計
              </th>
              <td className="px-4 py-2 text-right font-medium tabular-nums">
                {group.rows.reduce((sum, row) => sum + row.hours, 0)}時間
              </td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
}
