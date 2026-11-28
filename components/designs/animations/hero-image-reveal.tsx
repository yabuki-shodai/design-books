import { ImageMaskAnimation } from "./image-mask-animation";
import type { ImageAnimationProps } from "./image-props";
export function HeroImageReveal(props: ImageAnimationProps) {
  return <ImageMaskAnimation duration={1200} {...props} />;
}
