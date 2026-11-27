import { MotionBoundary } from "../feedback/motion-boundary";

export const BarLoading = () => {
  return (
    <MotionBoundary>
      <div role="status" aria-busy="true" className="flex w-full max-w-sm flex-col gap-3 py-4">
        <div className="overflow-hidden rounded-full bg-gray-100">
          <div
            aria-hidden="true"
            data-feedback-animate
            className="h-2 w-1/2 animate-pulse rounded-full bg-emerald-500"
          />
        </div>
        <p className="text-xs text-gray-500">画像をアップロードしています</p>
      </div>
    </MotionBoundary>
  );
};
