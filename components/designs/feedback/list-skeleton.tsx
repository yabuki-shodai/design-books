import { MotionBoundary } from "./motion-boundary";

export function ListSkeleton({
  count = 3,
  className = "",
}: { count?: number; className?: string } = {}) {
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-label="一覧を読み込んでいます"
        aria-busy="true"
        className={`w-full rounded-lg border border-neutral-200 bg-white ${className}`}
      >
        <div
          aria-hidden="true"
          data-feedback-animate
          className="divide-y divide-neutral-100 animate-pulse"
        >
          {Array.from({ length: Math.min(8, Math.max(1, count)) }, (_, index) => (
            <div key={index} className="flex items-center gap-4 p-4">
              <div className="size-11 shrink-0 rounded-lg bg-neutral-200" />
              <div className="flex-1 space-y-3">
                <div className="h-3 w-2/3 rounded bg-neutral-200" />
                <div className="h-2 w-4/5 rounded bg-neutral-100" />
              </div>
              <div className="h-3 w-8 rounded bg-neutral-100" />
            </div>
          ))}
        </div>
      </div>
    </MotionBoundary>
  );
}
