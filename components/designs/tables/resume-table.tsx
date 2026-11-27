import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export type ResumeData = {
  name: string;
  kana: string;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  history: readonly { date: string; description: string }[];
  qualifications: string;
  motivation: string;
};

export function ResumeTable({ data }: { data: ResumeData }) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-6 text-left text-2xl font-semibold tracking-[0.4em]">履歴書</caption>
        <colgroup>
          <col className="w-24" />
          <col />
          <col className="w-24" />
          <col className="w-28" />
        </colgroup>
        <tbody>
          <tr>
            <th scope="row" className={head}>
              ふりがな
            </th>
            <td colSpan={2} className={cell}>
              {data.kana}
            </td>
            <td rowSpan={3} className={`${cell} text-center align-middle`}>
              <div className="mx-auto flex aspect-[3/4] max-w-20 items-center justify-center border border-dashed border-neutral-300 text-xs text-neutral-400">
                写真
              </div>
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              氏名
            </th>
            <td colSpan={2} className={`${cell} text-xl`}>
              {data.name}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              生年月日
            </th>
            <td colSpan={2} className={cell}>
              {data.birthDate}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              住所
            </th>
            <td colSpan={3} className={cell}>
              {data.address}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              電話番号
            </th>
            <td className={cell}>{data.phone}</td>
            <th scope="row" className={head}>
              メール
            </th>
            <td className={cell}>{data.email}</td>
          </tr>
          <tr>
            <th scope="col" className={head}>
              年月
            </th>
            <th scope="col" colSpan={3} className={head}>
              学歴・職歴
            </th>
          </tr>
          {data.history.map((row, index) => (
            <tr key={index}>
              <th scope="row" className={`${cell} font-normal`}>
                {row.date}
              </th>
              <td colSpan={3} className={cell}>
                {row.description}
              </td>
            </tr>
          ))}
          <tr>
            <th scope="row" className={head}>
              資格・免許
            </th>
            <td colSpan={3} className={cell}>
              {data.qualifications}
            </td>
          </tr>
          <tr>
            <th scope="row" className={head}>
              志望動機
            </th>
            <td colSpan={3} className={`${cell} h-24 leading-7`}>
              {data.motivation}
            </td>
          </tr>
        </tbody>
      </table>
    </ReportFrame>
  );
}
