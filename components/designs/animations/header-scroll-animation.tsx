"use client";
import type { ReactNode } from "react";
import { useScrollScene } from "./use-scroll-scene";
import "./animations.css";
export function HeaderScrollAnimation({
  header,
  children,
  disabled = false,
}: {
  header: ReactNode;
  children: ReactNode;
  disabled?: boolean;
}) {
  const ref = useScrollScene({ disabled });
  return (
    <div ref={ref} className="animation-header-scroll relative min-h-[180svh]">
      <div className="animation-changing-header sticky top-0 z-10 border-b border-slate-200 px-6 py-5">
        {header}
      </div>
      <div className="px-6 py-20">{children}</div>
    </div>
  );
}
