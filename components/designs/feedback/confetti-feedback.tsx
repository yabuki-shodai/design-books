"use client";

import {
  useState,
  useRef,
  type RefObject,
  useEffect,
  type ReactNode,
  type CSSProperties,
} from "react";
import { PartyPopper } from "lucide-react";

/**
 * 紙吹雪フィードバック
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

function useDismissTimer(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  duration: number,
  dismiss: () => void,
  paused = false,
) {
  const activity = useFeedbackActivity(ref, open && duration > 0);
  const remaining = useRef(duration);
  const callback = useRef(dismiss);
  useEffect(() => {
    callback.current = dismiss;
  }, [dismiss]);
  useEffect(() => {
    remaining.current = Math.max(0, duration);
  }, [open, duration]);
  useEffect(() => {
    if (!open || duration <= 0 || paused || !activity.visible) return;
    const start = performance.now();
    const timer = window.setTimeout(() => callback.current(), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [open, duration, paused, activity.visible]);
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

function ConfettiFeedback({
  message = "設定が完了しました。",
  label = "完了する",
  className = "",
}: {
  message?: string;
  label?: string;
  className?: string;
} = {}) {
  const [burst, setBurst] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDismissTimer(ref, burst, 1600, () => setBurst(false));
  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-xl border border-neutral-200 p-10 text-center ${className}`}
    >
      <MotionBoundary enabled={burst}>
        {burst && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
          >
            {Array.from({ length: 20 }, (_, i) => (
              <span
                key={i}
                data-feedback-animate
                className="absolute top-0 h-2 w-1.5"
                style={
                  {
                    left: `${10 + ((i * 17) % 80)}%`,
                    backgroundColor: ["#059669", "#2563eb", "#d97706", "#7c3aed"][i % 4],
                    animation: `feedback-confetti 1.5s ${(i % 4) * 30}ms both`,
                    "--feedback-drift": `${(i % 2 ? 1 : -1) * (20 + i * 3)}px`,
                    "--feedback-spin": `${i * 65}deg`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}
        <PartyPopper aria-hidden="true" className="mx-auto mb-4 size-8 text-emerald-700" />
        <p role="status" className="mb-5 text-sm">
          {done ? message : "すべての手順を確認しました。"}
        </p>
        <button
          type="button"
          disabled={burst}
          onClick={() => {
            setDone(true);
            setBurst(true);
          }}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          {done ? "もう一度表示" : label}
        </button>
      </MotionBoundary>
    </div>
  );
}

function ConfettiFeedbackPreview() {
  return (
    <div className="w-full max-w-2xl">
      <ConfettiFeedback />
    </div>
  );
}

export { ConfettiFeedback };
export { ConfettiFeedbackPreview as Example };
