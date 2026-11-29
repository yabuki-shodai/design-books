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
 * バー型プログレス
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function progressValue(value: number | undefined, max = 100) {
  const maximum = Number.isFinite(max) && max > 0 ? max : 100;
  const current =
    value === undefined || !Number.isFinite(value)
      ? undefined
      : Math.max(0, Math.min(maximum, value));
  return {
    max: maximum,
    value: current,
    percent: current === undefined ? undefined : Math.round((current / maximum) * 100),
  };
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

function LinearProgress({
  value = 45,
  max = 100,
  indeterminate = false,
  label = "処理の進捗",
  size = "md",
  className = "",
}: {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  size?: "sm" | "md";
  className?: string;
} = {}) {
  const progress = progressValue(indeterminate ? undefined : value, max);
  const height = size === "sm" ? "h-1" : "h-2";
  return (
    <div className={`w-full space-y-2 ${className}`}>
      <div className="flex justify-between gap-4 text-sm">
        <span>{label}</span>
        <span className="text-neutral-500 tabular-nums">
          {progress.percent === undefined ? "処理中" : `${progress.percent}%`}
        </span>
      </div>
      {progress.value === undefined ? (
        <MotionBoundary>
          <div
            role="progressbar"
            aria-label={label}
            aria-valuetext="処理中"
            aria-busy="true"
            className={`${height} overflow-hidden rounded-full bg-neutral-200`}
          >
            <div
              data-feedback-animate
              className="h-full w-1/3 rounded-full bg-neutral-700"
              style={{ animation: "feedback-linear 1.5s ease-in-out infinite" }}
            />
          </div>
        </MotionBoundary>
      ) : (
        <progress
          aria-label={label}
          aria-busy={progress.value < progress.max}
          max={progress.max}
          value={progress.value}
          className={`block w-full overflow-hidden rounded-full bg-neutral-200 ${height} [&::-webkit-progress-bar]:bg-neutral-200 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-neutral-800 [&::-moz-progress-bar]:bg-neutral-800`}
        />
      )}
    </div>
  );
}

function LinearProgressPreview() {
  const [value, setValue] = useState(45);
  const [indeterminate, setIndeterminate] = useState(false);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <LinearProgress value={value} indeterminate={indeterminate} />
      <label className="block text-sm">
        進捗
        <input
          aria-label="進捗値"
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="mt-2 w-full accent-neutral-900"
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={indeterminate}
          onChange={(e) => setIndeterminate(e.target.checked)}
        />
        不確定の進捗
      </label>
    </div>
  );
}

export { LinearProgress };
export { LinearProgressPreview as Example };
