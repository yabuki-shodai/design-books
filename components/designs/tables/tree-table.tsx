"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

export type TreeTableNode = {
  id: string;
  name: string;
  owner: string;
  children?: readonly TreeTableNode[];
};

export function TreeTable({ rows }: { rows: readonly TreeTableNode[] }) {
  const [expanded, setExpanded] = useState<string[]>(
    rows.filter((row) => row.children?.length).map((row) => row.id),
  );
  function flatten(
    nodes: readonly TreeTableNode[],
    level = 0,
  ): { node: TreeTableNode; level: number }[] {
    return nodes.flatMap((node) => [
      { node, level },
      ...(node.children && expanded.includes(node.id) ? flatten(node.children, level + 1) : []),
    ]);
  }
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <caption className="sr-only">部署の階層構造</caption>
        <thead className="bg-neutral-50">
          <tr>
            <th scope="col" className="p-4 font-medium">
              部署
            </th>
            <th scope="col" className="p-4 font-medium">
              責任者
            </th>
          </tr>
        </thead>
        <tbody>
          {flatten(rows).map(({ node, level }) => (
            <tr key={node.id} className="border-t border-neutral-200">
              <th scope="row" className="p-3 text-left font-normal">
                <div style={{ paddingLeft: level * 24 }} className="flex items-center gap-2">
                  {node.children?.length ? (
                    <button
                      type="button"
                      aria-label={`${node.name}の下位部署`}
                      aria-expanded={expanded.includes(node.id)}
                      className="rounded p-1 focus-visible:outline-2 focus-visible:outline-blue-600"
                      onClick={() =>
                        setExpanded((current) =>
                          current.includes(node.id)
                            ? current.filter((id) => id !== node.id)
                            : [...current, node.id],
                        )
                      }
                    >
                      <ChevronRight
                        aria-hidden="true"
                        className={`size-4 ${expanded.includes(node.id) ? "rotate-90" : ""}`}
                      />
                    </button>
                  ) : (
                    <span className="w-6" />
                  )}
                  {node.name}
                </div>
              </th>
              <td className="p-4">{node.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
