export function ResponsiveTable({
  rows,
}: {
  rows: readonly { id: string; name: string; email: string; department: string; amount: number }[];
}) {
  const labels = ["氏名", "メールアドレス", "部署", "月額費用"];
  return (
    <div className="w-full md:overflow-x-auto md:rounded-lg md:border md:border-neutral-200">
      <table role="table" className="block w-full text-sm md:table">
        <caption className="sr-only">利用者情報</caption>
        <thead
          role="rowgroup"
          className="sr-only bg-neutral-50 md:not-sr-only md:table-header-group"
        >
          <tr role="row">
            {labels.map((label, index) => (
              <th
                key={label}
                role="columnheader"
                scope="col"
                className={`p-4 font-medium ${index === 3 ? "text-right" : "text-left"}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="grid gap-4 md:table-row-group">
          {rows.map((row) => (
            <tr
              role="row"
              key={row.id}
              className="block rounded-lg border border-neutral-200 bg-white p-4 md:table-row md:rounded-none md:border-x-0 md:border-b-0 md:border-t md:p-0"
            >
              {[row.name, row.email, row.department, `¥${row.amount.toLocaleString("ja-JP")}`].map(
                (value, index) => {
                  const Cell = index === 0 ? "th" : "td";
                  return (
                    <Cell
                      key={labels[index]}
                      role={index === 0 ? "rowheader" : "cell"}
                      scope={index === 0 ? "row" : undefined}
                      className={`flex min-w-0 justify-between gap-4 py-2 text-left font-normal md:table-cell md:p-4 ${index === 3 ? "md:text-right tabular-nums" : ""}`}
                    >
                      <span aria-hidden="true" className="shrink-0 text-neutral-500 md:hidden">
                        {labels[index]}
                      </span>
                      <span className="min-w-0 break-words text-right md:text-inherit">
                        {value}
                      </span>
                    </Cell>
                  );
                },
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
