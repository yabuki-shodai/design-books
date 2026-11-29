"use client";

import {
  type ReactNode,
  useRef,
  type RefObject,
  useState,
  useEffect,
  type CSSProperties,
} from "react";

/**
 * カードスケルトン
 * React・TypeScript・Tailwind CSS を使用。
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

function CardSkeleton({
  className = "",
}: {
  className?: string;
} = {}) {
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-label="カードを読み込んでいます"
        aria-busy="true"
        className={`w-full max-w-md rounded-xl border border-neutral-200 bg-white p-4 ${className}`}
      >
        <div aria-hidden="true" data-feedback-animate className="animate-pulse">
          <div className="aspect-video rounded-lg bg-neutral-200" />
          <div className="mt-5 h-4 w-3/4 rounded bg-neutral-200" />
          <div className="mt-3 h-3 rounded bg-neutral-100" />
          <div className="mt-2 h-3 w-4/5 rounded bg-neutral-100" />
          <div className="mt-6 flex items-center gap-3">
            <div className="size-8 rounded-full bg-neutral-200" />
            <div className="h-3 w-24 rounded bg-neutral-100" />
          </div>
        </div>
      </div>
    </MotionBoundary>
  );
}

function CardSkeletonPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {loading ? (
        <CardSkeleton />
      ) : (
        <div>
          <article className="overflow-hidden rounded-xl border border-neutral-200 p-4">
            <div className="aspect-video rounded-lg bg-neutral-200" />
            <h3 className="mt-4 font-semibold">デザインの基本原則</h3>
            <p className="mt-2 text-sm text-neutral-500">
              余白と文字の配置を整理するためのノート。
            </p>
          </article>
        </div>
      )}
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setLoading(!loading)}
      >
        {loading ? "コンテンツを表示" : "読み込み状態を表示"}
      </button>
    </div>
  );
}

export { CardSkeleton };
export { CardSkeletonPreview as Example };
