import { Motion, type MotionProps } from "./motion";
export function HeaderAppearanceAnimation(props: MotionProps) {
  return <Motion duration={650} distance={-30} {...props} effect="up" />;
}
