import { Motion, type MotionProps } from "./motion";
export function MaskRevealAnimation(props: MotionProps) {
  return <Motion {...props} effect="mask" />;
}
