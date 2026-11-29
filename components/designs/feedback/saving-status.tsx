"use client";

import { LoaderCircle, Check, CircleAlert, Clock } from "lucide-react";
import {
  type ReactNode,
  useRef,
  type RefObject,
  useState,
  useEffect,
  type CSSProperties,
} from "react";

/**
 * 保存状態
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

function SavingStatus({
  status = "unsaved",
  className = "",
}: {
  status?: "unsaved" | "saving" | "saved" | "error";
  className?: string;
} = {}) {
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

function useDemoProcess(ref: RefObject<HTMLDivElement | null>) {
  const [value, setValue] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "complete" | "cancelled" | "error">(
    "idle",
  );
  const [fail, setFail] = useState(false);
  const activity = useFeedbackActivity(ref, status === "running");
  useEffect(() => {
    if (status !== "running" || !activity.visible) return;
    const timer = window.setTimeout(() => {
      if (value >= 80) {
        setStatus(fail ? "error" : "complete");
        if (!fail) setValue(100);
      } else setValue(value + 20);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [value, status, activity.visible, fail]);
  return {
    value,
    status,
    fail,
    setFail,
    start: () => {
      setValue(0);
      setStatus("running");
    },
    cancel: () => setStatus("cancelled"),
  };
}

function SavingStatusPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  const [text, setText] = useState("新しいノート");
  const [saved, setSaved] = useState("");
  const [pending, setPending] = useState("");
  useEffect(() => {
    if (demo.status === "complete") queueMicrotask(() => setSaved(pending));
  }, [demo.status, pending]);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-4">
        <label className="block text-sm">
          ノート
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </label>
        <SavingStatus
          status={
            demo.status === "running"
              ? "saving"
              : demo.status === "error"
                ? "error"
                : text === saved
                  ? "saved"
                  : "unsaved"
          }
        />
        <button
          type="button"
          className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          disabled={demo.status === "running" || !text.trim()}
          onClick={() => {
            setPending(text);
            demo.start();
          }}
        >
          サンプル内で保存
        </button>
        <p className="text-xs text-neutral-500">保存済み：{saved || "未保存"}</p>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={demo.fail}
            disabled={demo.status === "running"}
            onChange={(e) => demo.setFail(e.target.checked)}
          />
          保存の失敗を再現
        </label>
      </div>
    </div>
  );
}

export { SavingStatus };
export { SavingStatusPreview as Example };
