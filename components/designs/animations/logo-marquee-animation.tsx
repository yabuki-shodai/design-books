"use client";

import { type ReactNode, type CSSProperties, useState, useRef, useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import "./logo-marquee-animation.css";

/**
 * 導入企業ロゴスクロール
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: logo-marquee-animation.css を同じ階層に配置。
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

function ContinuousMotion({
  children,
  effect,
  ...props
}: MotionProps & {
  effect: MotionEffect;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <div data-stopped={paused || props.disabled}>
      <Motion {...props} effect={effect} repeat disabled={props.disabled || paused}>
        {children}
      </Motion>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
        className="mt-5 rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        {paused ? "動きを再開" : "動きを停止"}
      </button>
    </div>
  );
}

function LogoMarqueeAnimation({
  children,
  duration = 22000,
  disabled = false,
}: {
  children: ReactNode;
  duration?: number;
  disabled?: boolean;
}) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="横に流れる内容"
      className="animation-marquee-window overflow-hidden rounded focus-visible:outline-2 focus-visible:outline-teal-700"
    >
      <ContinuousMotion
        disabled={disabled}
        duration={duration}
        easing="linear"
        effect="marquee"
        className="flex w-max"
      >
        <div className="shrink-0">{children}</div>
        <div aria-hidden="true" inert className="shrink-0">
          {children}
        </div>
      </ContinuousMotion>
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

function PartnerLogos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center justify-around gap-10 px-5 py-5 text-lg font-semibold tracking-wider text-slate-600"
    >
      {["SORA", "mori.", "NORTH", "つむぐ", "KAZE"].map((x) => (
        <span key={x} className="whitespace-nowrap">
          {x}
        </span>
      ))}
    </div>
  );
}

function LogoMarqueeAnimationPreview() {
  return (
    <PreviewFrame wide>
      <TrustNote />
      <LogoMarqueeAnimation>
        <PartnerLogos />
      </LogoMarqueeAnimation>
    </PreviewFrame>
  );
}

export { LogoMarqueeAnimation };
export { LogoMarqueeAnimationPreview as Example };
