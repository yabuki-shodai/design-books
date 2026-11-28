"use client";
import { ArrowUp } from "lucide-react";
export function BackToTopAnimation({
  targetId,
  label = "ページ上部へ",
}: {
  targetId: string;
  label?: string;
}) {
  return (
    <a
      href={`#${targetId}`}
      onClick={(event) => {
        const target = document.getElementById(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
        target.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
    >
      <ArrowUp
        aria-hidden="true"
        className="size-4 transition-transform group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
      />
      {label}
    </a>
  );
}
