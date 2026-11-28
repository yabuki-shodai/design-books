export function RankingTable({
  rows,
}: {
  rows: readonly { id: string; name: string; score: number; change: number }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[28rem] text-sm">
        <caption className="sr-only">売上ランキング</caption>
        <thead className="border-b border-neutral-200 text-neutral-500">
          <tr>
            {["順位", "商品名", "売上", "前月比"].map((label, index) => (
              <th
                key={label}
                scope="col"
                className={`px-5 py-3 font-medium ${index === 1 ? "text-left" : "text-right"}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.id}
              className={`border-b border-neutral-100 ${index === 0 ? "bg-amber-50" : ""}`}
            >
              <td className="px-5 py-4 text-right text-lg font-semibold tabular-nums">
                {index + 1}
              </td>
              <th scope="row" className="px-5 py-4 text-left font-medium">
                {row.name}
              </th>
              <td className="px-5 py-4 text-right tabular-nums">
                ¥{row.score.toLocaleString("ja-JP")}
              </td>
              <td
                className={`px-5 py-4 text-right tabular-nums ${row.change >= 0 ? "text-emerald-700" : "text-red-700"}`}
              >
                {row.change > 0 ? "+" : ""}
                {row.change}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
