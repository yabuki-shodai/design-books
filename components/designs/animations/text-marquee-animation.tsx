"use client";

import { type ReactNode, type CSSProperties, useState, useRef, useEffect } from "react";
import "./text-marquee-animation.css";

/**
 * ブランドメッセージスクロール
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: text-marquee-animation.css を同じ階層に配置。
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

function TextMarqueeAnimation({
  text,
  duration = 24000,
  disabled = false,
}: {
  text: string;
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
        duration={duration}
        disabled={disabled}
        easing="linear"
        effect="marquee"
        className="flex w-max"
      >
        <p className="shrink-0 px-6 text-3xl font-semibold tracking-wide text-slate-700 sm:text-5xl">
          {text}
        </p>
        <p
          aria-hidden="true"
          className="shrink-0 px-6 text-3xl font-semibold tracking-wide text-slate-700 sm:text-5xl"
        >
          {text}
        </p>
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

function TextMarqueeAnimationPreview() {
  return (
    <PreviewFrame wide>
      <p className="mb-7 text-xs tracking-widest text-slate-500">SAMPLE STUDIO · 架空のブランド</p>
      <TextMarqueeAnimation text="人と、アイデアと、これから。 IDEAS FOR TOMORROW." />
      <p className="mt-8 text-sm leading-7 text-slate-600">
        ともに考え、ともにつくる。私たちは、チームから生まれる可能性を信じています。
      </p>
    </PreviewFrame>
  );
}

export { TextMarqueeAnimation };
export { TextMarqueeAnimationPreview as Example };
