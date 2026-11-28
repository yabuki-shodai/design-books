import { Motion, type MotionProps } from "./motion";
export function HeroLogoReveal(props: MotionProps) {
  return <Motion duration={1500} {...props} effect="blur" />;
}
