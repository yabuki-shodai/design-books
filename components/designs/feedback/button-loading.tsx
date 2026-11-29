"use client";

import {
  type ButtonHTMLAttributes,
  type ReactNode,
  useRef,
  type RefObject,
  useState,
  useEffect,
  type CSSProperties,
} from "react";
import { LoaderCircle } from "lucide-react";

/**
 * ボタンローディング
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

function ButtonLoading({
  loading = false,
  children = "保存する",
  disabled,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
}) {
  return (
    <MotionBoundary className="inline-flex" enabled={loading}>
      <button
        {...props}
        type={props.type ?? "button"}
        disabled={disabled || loading}
        aria-busy={loading}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className}`}
      >
        {loading && (
          <LoaderCircle aria-hidden="true" data-feedback-animate className="size-4 animate-spin" />
        )}
        {loading ? "処理中…" : children}
      </button>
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

function ButtonLoadingPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-3">
        <ButtonLoading loading={demo.status === "running"} onClick={demo.start}>
          保存を試す
        </ButtonLoading>
        <p role="status" className="text-sm text-neutral-500">
          {demo.status === "complete" ? "サンプルの保存処理が完了しました。" : ""}
        </p>
      </div>
    </div>
  );
}

export { ButtonLoading };
export { ButtonLoadingPreview as Example };
