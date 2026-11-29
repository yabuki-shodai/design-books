"use client";

import { Wifi, WifiOff, LoaderCircle } from "lucide-react";
import {
  type ReactNode,
  useRef,
  type RefObject,
  useState,
  useEffect,
  type CSSProperties,
} from "react";

/**
 * 接続状態
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function useFeedbackActivity(ref: RefObject<HTMLElement | null>, enabled = true) {
  const [state, setState] = useState({ visible: false, reduced: true });
  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node || node.closest("[inert]")) return;
    let intersecting = false;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setState({
        visible: intersecting && document.visibilityState === "visible",
        reduced: media.matches,
      });
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", update);
    };
  }, [ref, enabled]);
  return { visible: enabled && state.visible, reduced: state.reduced };
}

function MotionBoundary({
  children,
  enabled = true,
  className = "w-full",
}: {
  children: ReactNode;
  enabled?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const activity = useFeedbackActivity(ref, enabled);
  return (
    <div
      ref={ref}
      className={className}
      style={
        {
          "--feedback-play-state": activity.visible && !activity.reduced ? "running" : "paused",
        } as CSSProperties
      }
    >
      <style>{`[data-feedback-animate]{animation-play-state:var(--feedback-play-state,paused)!important}[inert] [data-feedback-animate]{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){[data-feedback-animate]{animation:none!important;transition:none!important}}@keyframes feedback-linear{from{transform:translateX(-110%)}to{transform:translateX(350%)}}@keyframes feedback-dot{0%,70%,100%{transform:translateY(0);opacity:.4}35%{transform:translateY(-.35rem);opacity:1}}@keyframes feedback-confetti{from{transform:translate(0,-1rem) rotate(0);opacity:1}to{transform:translate(var(--feedback-drift),14rem) rotate(var(--feedback-spin));opacity:0}}`}</style>
      {children}
    </div>
  );
}

function ConnectionStatus({
  status = "online",
  className = "",
}: {
  status?: "online" | "offline" | "connecting";
  className?: string;
} = {}) {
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

function ConnectionStatusPreview() {
  const [status, setStatus] = useState<"online" | "offline" | "connecting">("online");
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <ConnectionStatus status={status} />
      <select
        aria-label="接続状態"
        value={status}
        onChange={(e) => setStatus(e.target.value as typeof status)}
        className="block rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
      >
        <option value="online">オンライン</option>
        <option value="offline">オフライン</option>
        <option value="connecting">接続中</option>
      </select>
    </div>
  );
}

export { ConnectionStatus };
export { ConnectionStatusPreview as Example };
