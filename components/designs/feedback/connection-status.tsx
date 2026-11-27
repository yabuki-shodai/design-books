import { Wifi, WifiOff, LoaderCircle } from "lucide-react";
import { MotionBoundary } from "./motion-boundary";
export function ConnectionStatus({
  status = "online",
  className = "",
}: { status?: "online" | "offline" | "connecting"; className?: string } = {}) {
  const Icon = status === "online" ? Wifi : status === "offline" ? WifiOff : LoaderCircle;
  return (
    <MotionBoundary enabled={status === "connecting"} className={`inline-flex ${className}`}>
      <span
        role="status"
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${status === "online" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : status === "offline" ? "border-neutral-300 bg-neutral-100 text-neutral-600" : "border-sky-200 bg-sky-50 text-sky-800"}`}
      >
        <Icon
          aria-hidden="true"
          data-feedback-animate
          className={`size-4 ${status === "connecting" ? "animate-spin" : ""}`}
        />
        {{ online: "オンライン", offline: "オフライン", connecting: "接続中" }[status]}
      </span>
    </MotionBoundary>
  );
}
