import type { ReactNode } from "react";

export function ComparisonTable({
  services,
  features,
}: {
  services: readonly string[];
  features: readonly { name: string; values: readonly ReactNode[] }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200">
      <table className="w-full min-w-[36rem] text-sm">
        <caption className="sr-only">サービス機能比較</caption>
        <thead className="bg-neutral-900 text-white">
          <tr>
            <th scope="col" className="p-4 text-left font-medium">
              機能
            </th>
            {services.map((name) => (
              <th key={name} scope="col" className="p-4 font-medium">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr key={feature.name} className="border-t border-neutral-200">
              <th scope="row" className="bg-neutral-50 p-4 text-left font-medium">
                {feature.name}
              </th>
              {services.map((name, index) => (
                <td key={name} className="p-4 text-center text-neutral-700">
                  {feature.values[index] ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
