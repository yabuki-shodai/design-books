import { Check, Clock, LoaderCircle, CircleAlert } from "lucide-react";
import { MotionBoundary } from "./motion-boundary";
export function SyncStatus({
  status = "idle",
  className = "",
}: { status?: "idle" | "syncing" | "synced" | "error"; className?: string } = {}) {
  const Icon =
    status === "syncing"
      ? LoaderCircle
      : status === "synced"
        ? Check
        : status === "error"
          ? CircleAlert
          : Clock;
  return (
    <MotionBoundary enabled={status === "syncing"} className={`inline-flex ${className}`}>
      <span
        role={status === "error" ? "alert" : "status"}
        className={`inline-flex items-center gap-2 text-sm ${status === "error" ? "text-red-700" : status === "synced" ? "text-emerald-700" : "text-neutral-500"}`}
      >
        <Icon
          aria-hidden="true"
          data-feedback-animate
          className={`size-4 ${status === "syncing" ? "animate-spin" : ""}`}
        />
        {
          {
            idle: "同期を待機しています",
            syncing: "データを同期しています",
            synced: "最新の状態です",
            error: "同期できませんでした",
          }[status]
        }
      </span>
    </MotionBoundary>
  );
}
