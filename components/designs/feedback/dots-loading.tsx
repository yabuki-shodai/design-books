import { MotionBoundary } from "./motion-boundary";

export function DotsLoading({
  message = "読み込んでいます",
  className = "",
}: { message?: string; className?: string } = {}) {
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-busy="true"
        className={`flex flex-col items-center gap-4 py-6 ${className}`}
      >
        <div aria-hidden="true" className="flex gap-2">
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              data-feedback-animate
              className="size-2.5 rounded-full bg-neutral-600"
              style={{
                animation: "feedback-dot 1.2s ease-in-out infinite",
                animationDelay: `${index * 160}ms`,
              }}
            />
          ))}
        </div>
        <span className="text-sm text-neutral-500">{message}</span>
      </div>
    </MotionBoundary>
  );
}
