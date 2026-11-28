import { BrandSurface } from "./brand-surface";
import type { MotionProps } from "./motion";
export function WaveLineAnimation(props: MotionProps) {
  return <BrandSurface {...props} effect="wave" />;
}
