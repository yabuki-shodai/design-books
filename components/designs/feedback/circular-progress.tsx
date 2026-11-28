import { MotionBoundary } from "./motion-boundary";
import { progressValue } from "./progress-value";

export function CircularProgress({
  value = 65,
  max = 100,
  indeterminate = false,
  label = "処理の進捗",
  size = 112,
  className = "",
}: {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  size?: number;
  className?: string;
} = {}) {
  const progress = progressValue(indeterminate ? undefined : value, max),
    length = 2 * Math.PI * 42;
  return (
    <MotionBoundary className="inline-flex">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={progress.max}
        aria-valuenow={progress.value}
        aria-valuetext={progress.percent === undefined ? "処理中" : `${progress.percent}%`}
        aria-busy={progress.percent !== 100}
        className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
        style={{ width: Math.max(48, size), height: Math.max(48, size) }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          data-feedback-animate={indeterminate ? "" : undefined}
          className={`absolute inset-0 size-full -rotate-90 ${indeterminate ? "animate-spin" : ""}`}
        >
          <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e5e5" strokeWidth="7" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="#262626"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={length}
            strokeDashoffset={length * (1 - (progress.percent ?? 25) / 100)}
          />
        </svg>
        <span aria-hidden="true" className="text-lg font-medium tabular-nums">
          {progress.percent === undefined ? "—" : `${progress.percent}%`}
        </span>
      </div>
    </MotionBoundary>
  );
}
