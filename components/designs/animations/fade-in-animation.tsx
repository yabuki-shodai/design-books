import { Motion, type MotionProps } from "./motion";
export function FadeInAnimation(props: MotionProps) {
  return <Motion {...props} effect="fade" />;
}
