import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function ReportTable({
  data,
}: {
  data: {
    title: string;
    date: string;
    author: string;
    department: string;
    subject: string;
    summary: string;
    details: string;
    actions: readonly { date: string; task: string; owner: string }[];
  };
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-center text-xl font-semibold tracking-widest">
          {data.title}
        </caption>
        <tbody>
          <tr>
            <th scope="row" className={`${head} w-24`}>
              報告日
            </th>
            <td className={cell}>{data.date}</td>
            <th scope="row" className={`${head} w-24`}>
              報告者
            </th>
            <td className={cell}>{data.author}</td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              所属
            </th>
            <td colSpan={3} className={cell}>
              {data.department}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              件名
            </th>
            <td colSpan={3} className={cell}>
              {data.subject}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              概要
            </th>
            <td colSpan={3} className={`${cell} leading-7`}>
              {data.summary}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              詳細
            </th>
            <td colSpan={3} className={`${cell} h-24 whitespace-pre-line leading-7`}>
              {data.details}
            </td>
          </tr>
          <tr>
            <th scope="colgroup" colSpan={4} className={`${head} bg-neutral-100`}>
              今後の対応
            </th>
          </tr>
          <tr>
            <th scope="col" className={head}>
              期限
            </th>
            <th scope="col" colSpan={2} className={head}>
              対応内容
            </th>
            <th scope="col" className={head}>
              担当者
            </th>
          </tr>
          {data.actions.map((action, index) => (
            <tr key={index}>
              <td className={cell}>{action.date}</td>
              <td colSpan={2} className={cell}>
                {action.task}
              </td>
              <td className={cell}>{action.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ReportFrame>
  );
}
