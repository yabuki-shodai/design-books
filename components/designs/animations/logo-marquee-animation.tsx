import { type ReactNode } from "react";
import { ContinuousMotion } from "./continuous-motion";
export function LogoMarqueeAnimation({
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
