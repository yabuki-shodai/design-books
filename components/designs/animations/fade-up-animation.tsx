import { Motion, type MotionProps } from "./motion";
export function FadeUpAnimation(props: MotionProps) {
  return <Motion {...props} effect="up" />;
}
