"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import "./motion.css";

/**
 * motion.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: motion.css を同じ階層に配置。
 */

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

function motionFrames(effect: MotionEffect, distance = 28, scale = 0.92): Keyframe[] {
  const frames: Record<MotionEffect, Keyframe[]> = {
    layer: [
      { opacity: 0, transform: "translateY(-60px) rotateX(35deg)" },
      { opacity: 1, transform: "translateY(0) rotateX(8deg)" },
    ],
    backgroundZoom: [{ transform: "scale(1)" }, { transform: "scale(1.12)" }],
    fade: [{ opacity: 0 }, { opacity: 1 }],
    up: [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: "translateY(0)" },
    ],
    left: [
      { opacity: 0, transform: `translateX(-${distance}px)` },
      { opacity: 1, transform: "translateX(0)" },
    ],
    right: [
      { opacity: 0, transform: `translateX(${distance}px)` },
      { opacity: 1, transform: "translateX(0)" },
    ],
    zoom: [
      { transform: `scale(${scale})`, opacity: 0 },
      { transform: "scale(1)", opacity: 1 },
    ],
    mask: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
    blur: [
      { opacity: 0, filter: "blur(7px)" },
      { opacity: 1, filter: "blur(0)" },
    ],
    scale: [
      { transform: `scaleY(${scale})`, opacity: 0 },
      { transform: "scaleY(1)", opacity: 1 },
    ],
    line: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
    pan: [
      { transform: "scale(1.12) translateX(-4%)" },
      { transform: "scale(1.12) translateX(4%)" },
    ],
    float: [
      { transform: "translateY(0) rotate(-2deg)" },
      { transform: `translateY(-${distance}px) rotate(2deg)` },
    ],
    draw: [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
    curtain: [{ clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0 0 0)" }],
    circle: [{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }],
    gray: [{ filter: "grayscale(1)" }, { filter: "grayscale(0)" }],
    overlay: [{ transform: "translateX(0)" }, { transform: "translateX(101%)" }],
    sweep: [{ transform: "translateX(-110%)" }, { transform: "translateX(110%)" }],
    rotate: [{ transform: "rotate(-5deg) scale(.95)" }, { transform: "rotate(0deg) scale(1)" }],
    pulse: [
      { opacity: 0.3, transform: "scale(.9)" },
      { opacity: 1, transform: "scale(1.08)" },
    ],
    marquee: [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
    morph: [
      { borderRadius: "35% 65% 60% 40% / 40% 40% 60% 60%" },
      { borderRadius: "65% 35% 35% 65% / 60% 65% 35% 40%" },
    ],
    crossfade: [
      { opacity: 0 },
      { opacity: 1, offset: 0.2 },
      { opacity: 1, offset: 0.7 },
      { opacity: 0 },
    ],
  };
  return frames[effect];
}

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

export { motionFrames };
export { Motion };
export type { MotionProps };
export type { MotionEffect };
