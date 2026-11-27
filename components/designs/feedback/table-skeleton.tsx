import { MotionBoundary } from "./motion-boundary";

export function TableSkeleton({
  rows = 4,
  columns = 3,
  className = "",
}: { rows?: number; columns?: number; className?: string } = {}) {
  const cells = Array.from({ length: Math.min(6, Math.max(1, columns)) }, (_, index) => index);
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-label="テーブルを読み込んでいます"
        aria-busy="true"
        className={`w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white ${className}`}
      >
        <table aria-hidden="true" data-feedback-animate className="w-full min-w-80 animate-pulse">
          <thead className="bg-neutral-50">
            <tr>
              {cells.map((index) => (
                <th scope="col" key={index} className="p-4">
                  <div className="h-3 w-2/3 rounded bg-neutral-200" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.min(8, Math.max(1, rows)) }, (_, index) => (
              <tr key={index} className="border-t border-neutral-100">
                {cells.map((column) => (
                  <td key={column} className="p-4">
                    <div className="h-3 w-4/5 rounded bg-neutral-100" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MotionBoundary>
  );
}
