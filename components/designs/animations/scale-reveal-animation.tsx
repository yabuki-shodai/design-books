import { Motion, type MotionProps } from "./motion";
export function ScaleRevealAnimation(props: MotionProps) {
  return <Motion {...props} effect="scale" />;
}
