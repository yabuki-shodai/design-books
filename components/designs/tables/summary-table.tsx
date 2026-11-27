export type SummaryRow = { id: string; name: string; quantity: number; price: number };

export function SummaryTable({ rows }: { rows: readonly SummaryRow[] }) {
  const totalQuantity = rows.reduce((sum, row) => sum + row.quantity, 0);
  const total = rows.reduce((sum, row) => sum + row.quantity * row.price, 0);
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[32rem] text-sm">
        <caption className="sr-only">商品別売上集計</caption>
        <thead className="bg-neutral-50">
          <tr>
            {["商品名", "販売数", "単価", "売上"].map((label, index) => (
              <th
                key={label}
                scope="col"
                className={`p-4 font-medium ${index ? "text-right" : "text-left"}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-neutral-200">
              <th scope="row" className="p-4 text-left font-normal">
                {row.name}
              </th>
              <td className="p-4 text-right tabular-nums">{row.quantity}</td>
              <td className="p-4 text-right tabular-nums">¥{row.price.toLocaleString("ja-JP")}</td>
              <td className="p-4 text-right tabular-nums">
                ¥{(row.quantity * row.price).toLocaleString("ja-JP")}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t-2 border-neutral-300 bg-neutral-50">
          <tr>
            <th scope="row" className="p-4 text-left">
              合計
            </th>
            <td className="p-4 text-right font-semibold tabular-nums">{totalQuantity}</td>
            <td className="p-4 text-right text-neutral-400">—</td>
            <td className="p-4 text-right font-semibold tabular-nums">
              ¥{total.toLocaleString("ja-JP")}
            </td>
          </tr>
          <tr>
            <th
              scope="row"
              colSpan={3}
              className="px-4 pb-4 text-right font-normal text-neutral-600"
            >
              1商品あたりの平均売上
            </th>
            <td className="px-4 pb-4 text-right tabular-nums">
              ¥{Math.round(rows.length ? total / rows.length : 0).toLocaleString("ja-JP")}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
