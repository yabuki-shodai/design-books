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
 * テーブルスケルトン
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

function TableSkeleton({
  rows = 4,
  columns = 3,
  className = "",
}: {
  rows?: number;
  columns?: number;
  className?: string;
} = {}) {
  const cells = Array.from({ length: Math.min(6, Math.max(1, columns)) }, (_, index) => index);
  return (
    <MotionBoundary>
      <div
        role="status"
        aria-label="テーブルを読み込んでいます"
        aria-busy="true"
        className={`w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white ${className}`}
      >
        <table aria-hidden="true" data-feedback-animate className="w-full min-w-80 animate-pulse">
          <thead className="bg-neutral-50">
            <tr>
              {cells.map((index) => (
                <th scope="col" key={index} className="p-4">
                  <div className="h-3 w-2/3 rounded bg-neutral-200" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.min(8, Math.max(1, rows)) }, (_, index) => (
              <tr key={index} className="border-t border-neutral-100">
                {cells.map((column) => (
                  <td key={column} className="p-4">
                    <div className="h-3 w-4/5 rounded bg-neutral-100" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MotionBoundary>
  );
}

function TableSkeletonPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {loading ? (
        <TableSkeleton />
      ) : (
        <div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className="border-b p-3">
                  氏名
                </th>
                <th scope="col" className="border-b p-3">
                  部署
                </th>
                <th scope="col" className="border-b p-3">
                  状態
                </th>
              </tr>
            </thead>
            <tbody>
              {["田中 花子", "佐藤 一郎", "鈴木 美咲"].map((x) => (
                <tr key={x}>
                  <th scope="row" className="border-b p-3 font-normal">
                    {x}
                  </th>
                  <td className="border-b p-3">制作部</td>
                  <td className="border-b p-3">在籍</td>
                </tr>
              ))}
            </tbody>
          </table>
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

export { TableSkeleton };
export { TableSkeletonPreview as Example };
