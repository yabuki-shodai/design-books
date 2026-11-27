import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function InspectionTable({
  date,
  inspector,
  rows,
}: {
  date: string;
  inspector: string;
  rows: readonly {
    id: string;
    category: string;
    item: string;
    standard: string;
    result: "良好" | "要対応";
    note: string;
  }[];
}) {
  return (
    <ReportFrame>
      <table>
        <caption className="pb-5 text-left text-xl font-semibold">設備点検表</caption>
        <thead>
          <tr>
            <th scope="row" className={head}>
              点検日
            </th>
            <td colSpan={2} className={cell}>
              {date}
            </td>
            <th scope="row" className={head}>
              担当
            </th>
            <td className={cell}>{inspector}</td>
          </tr>
          <tr>
            {["区分", "点検項目", "判定基準", "結果", "備考"].map((label) => (
              <th key={label} scope="col" className={head}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className={cell}>{row.category}</td>
              <th scope="row" className={`${cell} text-left font-normal`}>
                {row.item}
              </th>
              <td className={cell}>{row.standard}</td>
              <td
                className={`${cell} whitespace-nowrap ${row.result === "要対応" ? "font-semibold text-red-700" : "text-emerald-700"}`}
              >
                {row.result}
              </td>
              <td className={cell}>{row.note || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ReportFrame>
  );
}
