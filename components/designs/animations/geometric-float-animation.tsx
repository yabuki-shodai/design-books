"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import "./geometric-float-animation.css";

/**
 * 幾何学装飾の浮遊
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: geometric-float-animation.css を同じ階層に配置。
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

type BrandEffect = "gradient" | "geometric" | "line" | "circle" | "blob" | "wave" | "light";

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

function BrandSurface({
  effect,
  children,
  className = "",
  ...props
}: MotionProps & {
  effect: BrandEffect;
}) {
  return (
    <section
      className={`animation-brand-surface relative isolate overflow-hidden rounded-xl bg-stone-50 px-6 py-16 sm:px-10 ${className}`}
    >
      {effect === "gradient" && (
        <Motion
          {...props}
          repeat
          effect="pan"
          duration={14000}
          className="pointer-events-none absolute -inset-10 -z-10 bg-[linear-gradient(120deg,#f0fdfa,#fef3c7,#e0f2fe)]"
        >
          <span />
        </Motion>
      )}
      {effect === "geometric" && (
        <Motion
          {...props}
          repeat
          effect="float"
          distance={15}
          duration={7000}
          className="pointer-events-none absolute -right-10 top-8 -z-10 size-64 rotate-12 rounded-[2.5rem] border border-teal-900/15 bg-teal-100/30"
        >
          <span />
        </Motion>
      )}
      {effect === "line" && (
        <Motion
          {...props}
          repeat
          effect="line"
          duration={4000}
          className="pointer-events-none absolute right-0 top-12 -z-10 h-px w-2/3 origin-right bg-teal-700/40"
        >
          <span />
        </Motion>
      )}
      {effect === "circle" && (
        <Motion
          {...props}
          repeat
          effect="pulse"
          duration={6000}
          className="pointer-events-none absolute -right-20 top-0 -z-10 size-80 rounded-full border border-teal-800/20"
        >
          <span />
        </Motion>
      )}
      {effect === "blob" && (
        <Motion
          {...props}
          repeat
          effect="morph"
          duration={8000}
          className="pointer-events-none absolute -right-16 top-0 -z-10 size-80 rounded-[40%] bg-teal-100/60"
        >
          <span />
        </Motion>
      )}
      {effect === "wave" && (
        <Motion
          {...props}
          repeat
          effect="pan"
          duration={10000}
          className="pointer-events-none absolute -bottom-5 inset-x-0 -z-10"
        >
          <svg
            viewBox="0 0 800 150"
            fill="none"
            stroke="#0f766e"
            strokeOpacity=".25"
            aria-hidden="true"
          >
            <path d="M-50 80Q150-50 350 80T850 80M-50 100Q150-30 350 100T850 100" />
          </svg>
        </Motion>
      )}
      {effect === "light" && (
        <Motion
          {...props}
          effect="sweep"
          duration={2200}
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(110deg,transparent_35%,#ffffff90_50%,transparent_65%)]"
        >
          <span />
        </Motion>
      )}
      {children}
    </section>
  );
}

function GeometricFloatAnimation(props: MotionProps) {
  return <BrandSurface {...props} effect="geometric" />;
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

function CompanyCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-5">
      <p className="text-xs font-semibold tracking-[.18em] text-teal-800">
        SAMPLE STUDIO · 架空の企業
      </p>
      <h2
        className={`${compact ? "text-2xl" : "text-3xl sm:text-5xl"} font-semibold leading-[1.4] tracking-tight [text-wrap:balance]`}
      >
        働く時間に、
        <br />
        新しい余白を。
      </h2>
      <p className="max-w-lg text-sm leading-7 text-slate-600">
        日々の業務をひとつにつなぎ、チームの可能性を広げる。私たちは、心地よく働ける仕組みをつくります。
      </p>
    </div>
  );
}

function GeometricFloatAnimationPreview() {
  return (
    <PreviewFrame wide>
      <GeometricFloatAnimation>
        <CompanyCopy />
      </GeometricFloatAnimation>
    </PreviewFrame>
  );
}

export { GeometricFloatAnimation };
export { GeometricFloatAnimationPreview as Example };
