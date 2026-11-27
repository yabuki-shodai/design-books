import { ReportFrame, reportCell as cell, reportHead as head } from "./report-frame";

export function ProfileTable({
  name,
  sections,
}: {
  name: string;
  sections: readonly { title: string; fields: readonly { label: string; value: string }[] }[];
}) {
  return (
    <ReportFrame>
      <table className="table-fixed">
        <caption className="pb-5 text-left text-xl font-semibold">{name}</caption>
        {sections.map((section) => (
          <tbody key={section.title}>
            <tr>
              <th scope="rowgroup" colSpan={2} className={`${head} border-t-2 bg-neutral-100`}>
                {section.title}
              </th>
            </tr>
            {section.fields.map((field) => (
              <tr key={field.label}>
                <th scope="row" className={`${head} w-1/3`}>
                  {field.label}
                </th>
                <td className={cell}>{field.value}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </ReportFrame>
  );
}
