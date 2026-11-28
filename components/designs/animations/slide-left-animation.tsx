import { Motion, type MotionProps } from "./motion";
export function SlideLeftAnimation(props: MotionProps) {
  return <Motion {...props} effect="left" />;
}
