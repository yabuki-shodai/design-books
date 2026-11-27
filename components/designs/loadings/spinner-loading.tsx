import { MotionBoundary } from "../feedback/motion-boundary";

export const SpinnerLoading = ({
  message = "送信内容を反映しています",
  size = "md",
  className = "",
}: { message?: string; size?: "sm" | "md" | "lg"; className?: string } = {}) => {
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-busy="true"
        className={`flex w-full flex-col items-center gap-3 py-4 ${className}`}
      >
        <div
          aria-hidden="true"
          data-feedback-animate
          className={`${size === "sm" ? "size-5" : size === "lg" ? "size-14" : "size-10"} animate-spin rounded-full border-4 border-gray-200 border-t-emerald-500`}
        />
        <p className="text-xs text-gray-500">{message}</p>
      </div>
    </MotionBoundary>
  );
};
