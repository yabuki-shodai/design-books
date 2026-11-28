import { MotionBoundary } from "./motion-boundary";

export function CardSkeleton({ className = "" }: { className?: string } = {}) {
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-label="カードを読み込んでいます"
        aria-busy="true"
        className={`w-full max-w-md rounded-xl border border-neutral-200 bg-white p-4 ${className}`}
      >
        <div aria-hidden="true" data-feedback-animate className="animate-pulse">
          <div className="aspect-video rounded-lg bg-neutral-200" />
          <div className="mt-5 h-4 w-3/4 rounded bg-neutral-200" />
          <div className="mt-3 h-3 rounded bg-neutral-100" />
          <div className="mt-2 h-3 w-4/5 rounded bg-neutral-100" />
          <div className="mt-6 flex items-center gap-3">
            <div className="size-8 rounded-full bg-neutral-200" />
            <div className="h-3 w-24 rounded bg-neutral-100" />
          </div>
        </div>
      </div>
    </MotionBoundary>
  );
}
