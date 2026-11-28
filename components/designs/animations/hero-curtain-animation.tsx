import { ImageCurtainReveal } from "./image-curtain-reveal";
import type { ImageAnimationProps } from "./image-props";
export function HeroCurtainAnimation(props: ImageAnimationProps) {
  return <ImageCurtainReveal duration={1200} {...props} />;
}
