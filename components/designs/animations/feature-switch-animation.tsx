"use client";

import { type ReactNode, useState, useId, useRef, type CSSProperties, useEffect } from "react";
import { ChartNoAxesCombined, Check } from "lucide-react";
import "./feature-switch-animation.css";

/**
 * 機能画面の切り替え
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: feature-switch-animation.css を同じ階層に配置。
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

function FeatureSwitchAnimation({
  items,
  className = "",
}: {
  items: {
    label: string;
    content: ReactNode;
  }[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className={className}>
      <noscript>
        {items.map((item) => (
          <section key={item.label}>
            <h2>{item.label}</h2>
            {item.content}
          </section>
        ))}
      </noscript>
      <div role="tablist" aria-label="サービスの機能" className="mb-6 flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            ref={(el) => {
              tabs.current[i] = el;
            }}
            key={item.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={index === i}
            tabIndex={index === i ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              let next = i;
              if (e.key === "ArrowRight") next = (i + 1) % items.length;
              else if (e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = items.length - 1;
              else return;
              e.preventDefault();
              setIndex(next);
              tabs.current[next]?.focus();
            }}
            className={`rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${index === i ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 bg-white text-slate-700"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.label}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          tabIndex={0}
          hidden={index !== i}
          className="rounded focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {index === i ? (
            <Motion key={index} effect="fade" duration={400}>
              {item.content}
            </Motion>
          ) : (
            item.content
          )}
        </div>
      ))}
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

function ProductScreen({ tab = 0, compact = false }: { tab?: number; compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs">
        <span className="font-semibold tracking-widest">SAMPLE WORKS</span>
        <span className="text-slate-500">デモ画面</span>
      </div>
      <div className="flex">
        <div className="hidden w-32 shrink-0 space-y-5 border-r border-slate-100 p-4 text-xs text-slate-500 sm:block">
          <p className="font-semibold text-teal-800">概要</p>
          <p>プロジェクト</p>
          <p>レポート</p>
          <p>設定</p>
        </div>
        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold">
              {["チームの状況", "プロジェクト管理", "分析レポート"][tab % 3]}
            </h3>
            <ChartNoAxesCombined aria-hidden="true" size={20} className="text-teal-700" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["進行中", "完了", "達成率"].map((label, i) => (
              <div key={label} className="rounded-lg bg-slate-50 p-3">
                <p className="text-[10px] text-slate-500">{label}</p>
                <p className="mt-2 font-semibold tabular-nums">
                  {[12 + tab * 3, 38 + tab * 6, 86 + tab * 4][i]}
                  {i === 2 ? "%" : ""}
                </p>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="mt-5 space-y-3">
              {["企画内容の確認", "デザインの共有", "次回の打ち合わせ"].map((t, i) => (
                <div
                  key={t}
                  className="flex items-center gap-3 rounded border border-slate-100 p-3 text-xs"
                >
                  <Check aria-hidden="true" size={15} className="text-teal-700" />
                  {t}
                  <span className="ml-auto text-slate-400">0{i + 1}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FeatureSwitchAnimationPreview() {
  return (
    <PreviewFrame wide>
      <FeatureSwitchAnimation
        items={["チームの状況", "プロジェクト", "レポート"].map((label, i) => ({
          label,
          content: <ProductScreen tab={i} />,
        }))}
      />
    </PreviewFrame>
  );
}

export { FeatureSwitchAnimation };
export { FeatureSwitchAnimationPreview as Example };
