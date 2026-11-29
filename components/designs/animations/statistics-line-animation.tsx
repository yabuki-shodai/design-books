"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import "./statistics-line-animation.css";

/**
 * 成長率の折れ線グラフ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: statistics-line-animation.css を同じ階層に配置。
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

function StatisticsLineAnimation({
  values,
  labels,
  duration = 1800,
  disabled = false,
}: {
  values: number[];
  labels: string[];
  duration?: number;
  disabled?: boolean;
}) {
  const max = Math.max(1, ...values);
  const path = values
    .map(
      (v, i) =>
        `${i ? "L" : "M"}${20 + (i * 360) / Math.max(1, values.length - 1)} ${140 - (v / max) * 120}`,
    )
    .join(" ");
  return (
    <figure>
      <SvgLineDrawing paths={[path]} label="実績の推移" duration={duration} disabled={disabled} />
      <figcaption className="mt-3 flex justify-between gap-3 text-xs text-slate-500">
        {labels.map((l, i) => (
          <span key={l}>
            {l}
            <span className="block pt-1 text-slate-700">{values[i]?.toLocaleString("ja-JP")}</span>
          </span>
        ))}
      </figcaption>
    </figure>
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

function StatisticsLineAnimationPreview() {
  return (
    <PreviewFrame>
      <TrustNote />
      <h2 className="mb-7 text-xl font-semibold">利用者数の推移</h2>
      <StatisticsLineAnimation
        labels={["2023年", "2024年", "2025年", "2026年"]}
        values={[1200, 2400, 3100, 4800]}
      />
    </PreviewFrame>
  );
}

export { StatisticsLineAnimation };
export { StatisticsLineAnimationPreview as Example };
