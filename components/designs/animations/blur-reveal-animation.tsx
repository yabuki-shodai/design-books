import { Motion, type MotionProps } from "./motion";
export function BlurRevealAnimation(props: MotionProps) {
  return <Motion {...props} effect="blur" />;
}
