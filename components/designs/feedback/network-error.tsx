"use client";

import {
  type ReactNode,
  useRef,
  type RefObject,
  useState,
  useEffect,
  type ButtonHTMLAttributes,
  type CSSProperties,
} from "react";
import { WifiOff, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";

/**
 * ネットワークエラー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function NetworkError({
  title = "接続できませんでした",
  message = "ネットワーク接続を確認してから、もう一度お試しください。",
  action,
  className = "",
}: {
  title?: ReactNode;
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) {
  return (
    <section
      role="alert"
      className={`flex w-full flex-col items-center rounded-xl border border-neutral-200 p-6 text-center sm:p-10 ${className}`}
    >
      <span className="mb-4 rounded-full p-3 text-neutral-600 bg-neutral-100">
        <WifiOff aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/categories/feedback"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            再読み込み
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
}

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

function SuccessState({
  title = "登録が完了しました",
  message = "入力いただいた内容を受け付けました。",
  action,
  className = "",
}: {
  title?: ReactNode;
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) {
  return (
    <section
      role="status"
      className={`flex w-full flex-col items-center rounded-xl border border-neutral-200 p-6 text-center sm:p-10 ${className}`}
    >
      <span className="mb-4 rounded-full p-3 text-emerald-700 bg-emerald-50">
        <CircleCheck aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/categories/feedback"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            一覧に戻る
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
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

function NetworkErrorPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-4">
        {demo.status === "complete" ? (
          <SuccessState
            title="サンプルの再試行が完了しました"
            message="実際の通信は行っていません。"
            action={
              <button
                type="button"
                className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
                onClick={demo.cancel}
              >
                エラー表示に戻る
              </button>
            }
          />
        ) : (
          <NetworkError
            action={
              <ButtonLoading loading={demo.status === "running"} onClick={demo.start}>
                再試行
              </ButtonLoading>
            }
          />
        )}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            disabled={demo.status === "running"}
            checked={demo.fail}
            onChange={(e) => demo.setFail(e.target.checked)}
          />
          再試行も失敗する状態を再現
        </label>
        {demo.status === "error" && (
          <p role="alert" className="text-sm text-red-700">
            再試行に失敗しました。
          </p>
        )}
      </div>
    </div>
  );
}

export { NetworkError };
export { NetworkErrorPreview as Example };
