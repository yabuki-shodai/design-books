import { Motion, type MotionProps } from "./motion";
export function SlideRightAnimation(props: MotionProps) {
  return <Motion {...props} effect="right" />;
}
