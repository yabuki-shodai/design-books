import type { ReactNode } from "react";
import { ReportFrame, reportCell, reportHead } from "./report-frame";

export type MergedCell = {
  key: string;
  content: ReactNode;
  rowSpan?: number;
  colSpan?: number;
  header?: boolean;
  scope?: "row" | "col" | "rowgroup" | "colgroup";
};

export function MergedCellTable({
  label,
  rows,
}: {
  label: string;
  rows: readonly (readonly MergedCell[])[];
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="sr-only">{label}</caption>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((item) => {
                const Cell = item.header ? "th" : "td";
                return (
                  <Cell
                    key={item.key}
                    scope={item.header ? (item.scope ?? "row") : undefined}
                    rowSpan={item.rowSpan}
                    colSpan={item.colSpan}
                    className={item.header ? reportHead : reportCell}
                  >
                    {item.content}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </ReportFrame>
  );
}
