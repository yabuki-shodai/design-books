"use client";

import { type ReactNode, useState, useRef, useEffect } from "react";

/**
 * page-transition.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type PageTransitionProps = {
  pages: {
    label: string;
    content: ReactNode;
  }[];
  duration?: number;
  disabled?: boolean;
  className?: string;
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

function PageTransition({
  pages,
  duration = 650,
  disabled = false,
  className = "",
  effect = "fade",
}: PageTransitionProps & {
  effect?: MotionEffect;
}) {
  const [index, setIndex] = useState(0);
  const stage = useRef<HTMLElement>(null);
  const previous = useRef(index);
  useEffect(() => {
    if (previous.current === index) return;
    previous.current = index;
    const node = stage.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    if (disabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = node.animate(motionFrames(effect, 50), {
      duration,
      easing: "cubic-bezier(.22,1,.36,1)",
      fill: "both",
    });
    return () => animation.cancel();
  }, [index, effect, duration, disabled]);
  return (
    <div className={className}>
      <noscript>
        {pages.map((page) => (
          <section key={page.label}>
            <h2>{page.label}</h2>
            {page.content}
          </section>
        ))}
      </noscript>
      <nav aria-label="プレビュー内の画面切り替え" className="mb-6 flex flex-wrap gap-3">
        {pages.map((p, i) => (
          <button
            key={p.label}
            type="button"
            aria-current={index === i ? "page" : undefined}
            onClick={() => setIndex(i)}
            className={`rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${index === i ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 bg-white text-slate-700"}`}
          >
            {p.label}
          </button>
        ))}
      </nav>
      <section
        ref={stage}
        tabIndex={-1}
        aria-label={pages[index]?.label}
        className="min-h-80 overflow-hidden rounded-xl bg-stone-50 p-6 focus-visible:outline-2 focus-visible:outline-teal-700 sm:p-10"
      >
        {pages[index]?.content}
      </section>
    </div>
  );
}

export { PageTransition };
export type { PageTransitionProps };
