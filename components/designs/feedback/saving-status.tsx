import { Check, Clock, LoaderCircle, CircleAlert } from "lucide-react";
import { MotionBoundary } from "./motion-boundary";
export function SavingStatus({
  status = "unsaved",
  className = "",
}: { status?: "unsaved" | "saving" | "saved" | "error"; className?: string } = {}) {
  const Icon =
    status === "saving"
      ? LoaderCircle
      : status === "saved"
        ? Check
        : status === "error"
          ? CircleAlert
          : Clock;
  return (
    <MotionBoundary enabled={status === "saving"} className={`inline-flex ${className}`}>
      <span
        role={status === "error" ? "alert" : "status"}
        className={`inline-flex items-center gap-2 text-sm ${status === "error" ? "text-red-700" : status === "saved" ? "text-emerald-700" : "text-neutral-500"}`}
      >
        <Icon
          aria-hidden="true"
          data-feedback-animate
          className={`size-4 ${status === "saving" ? "animate-spin" : ""}`}
        />
        {
          {
            unsaved: "未保存の変更があります",
            saving: "保存中…",
            saved: "すべての変更を保存しました",
            error: "保存に失敗しました",
          }[status]
        }
      </span>
    </MotionBoundary>
  );
}
