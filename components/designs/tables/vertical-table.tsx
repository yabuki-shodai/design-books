import type { ReactNode } from "react";

export type VerticalTableProps = {
  rows: readonly { label: string; value: ReactNode }[];
  label: string;
  className?: string;
};

export function VerticalTable({ rows, label, className = "" }: VerticalTableProps) {
  return (
    <div
      className={`w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white ${className}`}
    >
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-neutral-200 last:border-b-0">
              <th
                scope="row"
                className="w-1/3 min-w-28 bg-neutral-50 px-4 py-4 font-medium text-neutral-700"
              >
                {row.label}
              </th>
              <td className="px-4 py-4 text-neutral-900">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
