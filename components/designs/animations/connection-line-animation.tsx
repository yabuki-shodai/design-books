"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import "./connection-line-animation.css";

/**
 * 機能間の接続線
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: connection-line-animation.css を同じ階層に配置。
 */

type SvgLineDrawingProps = {
  paths: string[];
  label: string;
  viewBox?: string;
  className?: string;
  duration?: number;
  delay?: number;
  disabled?: boolean;
  color?: string;
};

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

function SvgLineDrawing({
  paths,
  label,
  viewBox = "0 0 400 160",
  className = "",
  duration = 1600,
  delay = 0,
  disabled = false,
  color = "#0f766e",
}: SvgLineDrawingProps) {
  return (
    <Motion
      group
      effect="draw"
      duration={duration}
      delay={delay}
      disabled={disabled}
      className={className}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={viewBox}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full"
      >
        {paths.map((d, i) => (
          <path key={i} d={d} data-motion-item pathLength="1" strokeDasharray="1" />
        ))}
      </svg>
    </Motion>
  );
}

function ConnectionLineAnimation({
  labels,
  disabled = false,
}: {
  labels: string[];
  disabled?: boolean;
}) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 text-center">
        {labels.map((l) => (
          <div
            key={l}
            className="rounded-lg border border-slate-200 bg-white px-2 py-5 text-sm font-medium"
          >
            {l}
          </div>
        ))}
      </div>
      <SvgLineDrawing
        paths={["M65 0V60H200V120", "M335 0V60H200", "M200 0V120"]}
        label="各機能がひとつの基盤につながる"
        disabled={disabled}
      />
      <p className="text-center text-sm font-medium text-teal-800">共通データ基盤</p>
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

function ConnectionLineAnimationPreview() {
  return (
    <PreviewFrame>
      <ConnectionLineAnimation labels={["顧客管理", "プロジェクト", "分析レポート"]} />
    </PreviewFrame>
  );
}

export { ConnectionLineAnimation };
export { ConnectionLineAnimationPreview as Example };
