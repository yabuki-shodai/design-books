import { StaggerAnimation } from "./stagger-animation";
import type { MotionProps } from "./motion";
export function HeroTextReveal(props: MotionProps) {
  return <StaggerAnimation staggerDelay={180} duration={1100} {...props} />;
}
