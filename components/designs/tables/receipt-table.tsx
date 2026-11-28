import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function ReceiptTable({
  data,
}: {
  data: {
    number: string;
    date: string;
    recipient: string;
    amount: number;
    purpose: string;
    issuer: string;
    address: string;
  };
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-center text-2xl font-semibold tracking-[0.5em]">
          領収書
        </caption>
        <tbody>
          <tr>
            <th scope="row" className={`${head} w-28`}>
              宛名
            </th>
            <td colSpan={2} className={`${cell} text-lg`}>
              {data.recipient} 様
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              領収金額
            </th>
            <td
              colSpan={2}
              className={`${cell} border-b-2 py-6 text-right text-3xl font-semibold tabular-nums`}
            >
              ¥{data.amount.toLocaleString("ja-JP")}−
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              但し書き
            </th>
            <td colSpan={2} className={cell}>
              {data.purpose}として、上記金額を領収いたしました。
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              発行日
            </th>
            <td className={cell}>{data.date}</td>
            <td rowSpan={3} className={`${cell} w-28 align-middle`}>
              <div className="mx-auto flex h-20 w-16 items-center justify-center border border-dashed border-neutral-300 text-xs text-neutral-400">
                収入印紙
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              領収書番号
            </th>
            <td className={cell}>{data.number}</td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              発行者
            </th>
            <td className={`${cell} leading-7`}>
              {data.issuer}
              <br />
              {data.address}
            </td>
          </tr>
        </tbody>
      </table>
    </ReportFrame>
  );
}
