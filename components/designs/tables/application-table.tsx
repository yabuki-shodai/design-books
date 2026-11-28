import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function ApplicationTable({
  data,
}: {
  data: {
    number: string;
    date: string;
    name: string;
    department: string;
    type: string;
    period: string;
    reason: string;
    approvers: readonly string[];
  };
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-center text-xl font-semibold tracking-widest">
          休暇申請書
        </caption>
        <tbody>
          <tr>
            <th scope="row" className={`${head} w-28`}>
              申請番号
            </th>
            <td className={cell}>{data.number}</td>
            <th scope="row" className={`${head} w-28`}>
              申請日
            </th>
            <td className={cell}>{data.date}</td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              所属
            </th>
            <td className={cell}>{data.department}</td>
            <th scope="row" className={head}>
              申請者
            </th>
            <td className={cell}>{data.name}</td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              休暇区分
            </th>
            <td colSpan={3} className={cell}>
              {data.type}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              取得期間
            </th>
            <td colSpan={3} className={cell}>
              {data.period}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              申請理由
            </th>
            <td colSpan={3} className={`${cell} h-28 leading-7`}>
              {data.reason}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              承認欄
            </th>
            <td colSpan={3} className={cell}>
              <div className="grid grid-cols-3 divide-x divide-neutral-300">
                {data.approvers.map((name) => (
                  <div key={name} className="min-h-20 px-3 text-center text-xs">
                    {name}
                  </div>
                ))}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </ReportFrame>
  );
}
