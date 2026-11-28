import { Motion, type MotionProps } from "./motion";
export function ZoomInAnimation(props: MotionProps) {
  return <Motion {...props} effect="zoom" />;
}
