import type { ReactNode } from "react";
import { Motion, type MotionProps } from "./motion";
export function HeroSplitAnimation({
  children,
  visual,
  className = "",
  ...props
}: MotionProps & { visual: ReactNode }) {
  return (
    <Motion
      {...props}
      group
      className={`grid items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12 ${className}`}
    >
      <div data-motion-item data-motion-effect="left">
        {children}
      </div>
      <div data-motion-item data-motion-effect="right" className="min-w-0">
        {visual}
      </div>
    </Motion>
  );
}
