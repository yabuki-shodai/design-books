export function SpecificationTable({
  sections,
}: {
  sections: readonly { name: string; items: readonly { label: string; value: string }[] }[];
}) {
  return (
    <div className="w-full overflow-x-auto border border-neutral-300 bg-white">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">製品仕様</caption>
        {sections.map((section) => (
          <tbody key={section.name}>
            <tr>
              <th
                scope="rowgroup"
                colSpan={2}
                className="border-y border-neutral-300 bg-neutral-100 px-4 py-2 font-semibold"
              >
                {section.name}
              </th>
            </tr>
            {section.items.map((item) => (
              <tr key={item.label} className="border-t border-neutral-200">
                <th
                  scope="row"
                  className="w-1/3 min-w-28 bg-neutral-50 px-4 py-3 font-normal text-neutral-600"
                >
                  {item.label}
                </th>
                <td className="px-4 py-3">{item.value}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
