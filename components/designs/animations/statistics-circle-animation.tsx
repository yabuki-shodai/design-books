"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import "./statistics-circle-animation.css";

/**
 * 満足度の円形グラフ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: statistics-circle-animation.css を同じ階層に配置。
 */

type MotionProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  easing?: string;
  distance?: number;
  scale?: number;
  threshold?: number;
  once?: boolean;
  repeat?: boolean;
  disabled?: boolean;
  staggerDelay?: number;
  style?: CSSProperties;
};

type MotionEffect =
  | "layer"
  | "backgroundZoom"
  | "fade"
  | "up"
  | "left"
  | "right"
  | "zoom"
  | "mask"
  | "blur"
  | "scale"
  | "line"
  | "pan"
  | "float"
  | "draw"
  | "curtain"
  | "circle"
  | "gray"
  | "overlay"
  | "sweep"
  | "rotate"
  | "pulse"
  | "marquee"
  | "morph"
  | "crossfade";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.
function Motion({
  children,
  className = "",
  effect = "up",
  duration = 850,
  delay = 0,
  easing = "cubic-bezier(.22,1,.36,1)",
  distance = 28,
  scale = 0.92,
  threshold = 0.12,
  once = true,
  repeat = false,
  disabled = false,
  staggerDelay = 110,
  style,
  group = false,
}: MotionProps & {
  effect?: MotionEffect;
  group?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || disabled || root.closest("[inert]")) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let started = false,
      inView = false;
    const clear = () => {
      root.removeAttribute("data-motion-ready");
      started = false;
    };
    const update = () => {
      if (media.matches) {
        clear();
        return;
      }
      if (inView && document.visibilityState === "visible") {
        if (!started) {
          if (group)
            root
              .querySelectorAll<HTMLElement | SVGElement>("[data-motion-item]")
              .forEach((node, index) => {
                node.style.setProperty("--motion-index", String(index));
                if (node.dataset.motionEffect)
                  node.style.setProperty(
                    "--motion-name",
                    `design-animation-${node.dataset.motionEffect}`,
                  );
              });
          root.dataset.motionReady = "true";
          started = true;
        }
        root.style.setProperty("--motion-state", "running");
      } else {
        root.style.setProperty("--motion-state", "paused");
        if (!inView && !once && !repeat) clear();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: Math.min(1, Math.max(0, threshold)) },
    );
    observer.observe(root);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      clear();
    };
  }, [
    effect,
    duration,
    delay,
    easing,
    distance,
    scale,
    threshold,
    once,
    repeat,
    disabled,
    staggerDelay,
    group,
  ]);
  return (
    <div
      ref={ref}
      data-motion-group={group}
      className={`animation-motion ${className}`}
      style={
        {
          "--motion-name": `design-animation-${effect}`,
          "--motion-duration": `${Math.max(100, duration)}ms`,
          "--motion-delay": `${Math.max(0, delay)}ms`,
          "--motion-easing": easing,
          "--motion-distance": `${distance}px`,
          "--motion-scale": scale,
          "--motion-stagger": `${staggerDelay}ms`,
          "--motion-iterations": repeat ? "infinite" : 1,
          "--motion-direction":
            repeat && !["marquee", "crossfade", "sweep"].includes(effect) ? "alternate" : "normal",
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

function StatisticsCircleAnimation({
  value,
  label,
  duration = 1500,
  disabled = false,
}: {
  value: number;
  label: string;
  duration?: number;
  disabled?: boolean;
}) {
  const amount = Math.max(0, Math.min(100, value));
  return (
    <div className="relative mx-auto w-56">
      <Motion group effect="draw" duration={duration} disabled={disabled}>
        <svg viewBox="0 0 120 120" aria-hidden="true" className="-rotate-90">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" strokeWidth="7" />
          <circle
            data-motion-item
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#0f766e"
            strokeWidth="7"
            pathLength="1"
            strokeDasharray={`${amount / 100} 1`}
            strokeLinecap="round"
          />
        </svg>
      </Motion>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-4xl font-semibold tabular-nums">
          {amount}
          <span className="text-lg">%</span>
        </p>
        <p className="mt-2 text-sm text-slate-600">{label}</p>
      </div>
    </div>
  );
}

function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 text-slate-900 ${wide ? "max-w-6xl px-6 py-14 sm:px-10" : "max-w-3xl p-6 sm:p-10"}`}
    >
      {children}
    </div>
  );
}

function TrustNote() {
  return (
    <p className="mb-6 flex items-center gap-2 text-xs text-slate-500">
      <ShieldCheck aria-hidden="true" size={15} />
      架空の企業・実績によるサンプル
    </p>
  );
}

function StatisticsCircleAnimationPreview() {
  return (
    <PreviewFrame>
      <TrustNote />
      <StatisticsCircleAnimation value={96} label="利用満足度" />
    </PreviewFrame>
  );
}

export { StatisticsCircleAnimation };
export { StatisticsCircleAnimationPreview as Example };
