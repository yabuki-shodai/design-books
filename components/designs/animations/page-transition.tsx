"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motionFrames, type MotionEffect } from "./motion";
export type PageTransitionProps = {
  pages: { label: string; content: ReactNode }[];
  duration?: number;
  disabled?: boolean;
  className?: string;
};
export function PageTransition({
  pages,
  duration = 650,
  disabled = false,
  className = "",
  effect = "fade",
}: PageTransitionProps & { effect?: MotionEffect }) {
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
