import { MotionBoundary } from "./motion-boundary";
import { progressValue } from "./progress-value";

export function LinearProgress({
  value = 45,
  max = 100,
  indeterminate = false,
  label = "処理の進捗",
  size = "md",
  className = "",
}: {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  size?: "sm" | "md";
  className?: string;
} = {}) {
  const progress = progressValue(indeterminate ? undefined : value, max);
  const height = size === "sm" ? "h-1" : "h-2";
  return (
    <div className={`w-full space-y-2 ${className}`}>
      <div className="flex justify-between gap-4 text-sm">
        <span>{label}</span>
        <span className="text-neutral-500 tabular-nums">
          {progress.percent === undefined ? "処理中" : `${progress.percent}%`}
        </span>
      </div>
      {progress.value === undefined ? (
        <MotionBoundary>
          <div
            role="progressbar"
            aria-label={label}
            aria-valuetext="処理中"
            aria-busy="true"
            className={`${height} overflow-hidden rounded-full bg-neutral-200`}
          >
            <div
              data-feedback-animate
              className="h-full w-1/3 rounded-full bg-neutral-700"
              style={{ animation: "feedback-linear 1.5s ease-in-out infinite" }}
            />
          </div>
        </MotionBoundary>
      ) : (
        <progress
          aria-label={label}
          aria-busy={progress.value < progress.max}
          max={progress.max}
          value={progress.value}
          className={`block w-full overflow-hidden rounded-full bg-neutral-200 ${height} [&::-webkit-progress-bar]:bg-neutral-200 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-neutral-800 [&::-moz-progress-bar]:bg-neutral-800`}
        />
      )}
    </div>
  );
}
