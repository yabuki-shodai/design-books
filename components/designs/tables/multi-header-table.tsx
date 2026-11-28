import { Fragment } from "react";
import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function MultiHeaderTable({
  periods,
  rows,
}: {
  periods: readonly [string, string];
  rows: readonly {
    id: string;
    department: string;
    sales: readonly [number, number];
    profit: readonly [number, number];
  }[];
}) {
  return (
    <ReportFrame>
      <table>
        <caption className="sr-only">部門別売上・利益比較（万円）</caption>
        <thead>
          <tr>
            <th scope="col" rowSpan={2} className={head}>
              部門
            </th>
            {periods.map((period) => (
              <th key={period} scope="colgroup" colSpan={2} className={`${head} text-center`}>
                {period}
              </th>
            ))}
          </tr>
          <tr>
            {periods.map((period) => (
              <Fragment key={period}>
                <th key={`${period}-sales`} scope="col" className={`${head} text-right`}>
                  売上（万円）
                </th>
                <th key={`${period}-profit`} scope="col" className={`${head} text-right`}>
                  利益（万円）
                </th>
              </Fragment>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className={head}>
                {row.department}
              </th>
              {periods.flatMap((period, index) => [
                <td key={`${period}-sales`} className={`${cell} text-right tabular-nums`}>
                  {row.sales[index].toLocaleString("ja-JP")}
                </td>,
                <td key={`${period}-profit`} className={`${cell} text-right tabular-nums`}>
                  {row.profit[index].toLocaleString("ja-JP")}
                </td>,
              ])}
            </tr>
          ))}
        </tbody>
      </table>
    </ReportFrame>
  );
}
