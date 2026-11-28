import type { ReactNode } from "react";
import { Motion, type MotionProps } from "./motion";
import "./animations.css";

export function DeviceMockupAnimation({
  desktop,
  mobile,
  className = "",
  ...props
}: Omit<MotionProps, "children"> & { desktop: ReactNode; mobile: ReactNode }) {
  return (
    <div className={`animation-device-mockup ${className}`}>
      <Motion {...props} group effect="up" staggerDelay={300} className="animation-device-stage">
        <div data-motion-item className="animation-desktop-frame">
          <div className="animation-desktop-viewport">{desktop}</div>
          <div aria-hidden="true" className="animation-desktop-chin">
            <span />
          </div>
        </div>
        <div data-motion-item className="animation-phone-frame">
          <span aria-hidden="true" className="animation-phone-camera" />
          <div className="animation-phone-viewport">{mobile}</div>
        </div>
      </Motion>
    </div>
  );
}
