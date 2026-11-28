import { StaggerAnimation } from "./stagger-animation";
import type { MotionProps } from "./motion";
export function ProductMockupAnimation(props: MotionProps) {
  return <StaggerAnimation staggerDelay={180} duration={1000} {...props} />;
}
