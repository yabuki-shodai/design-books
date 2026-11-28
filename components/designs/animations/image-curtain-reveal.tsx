import { Motion } from "./motion";
import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
export function ImageCurtainReveal({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <Motion
      {...props}
      effect="curtain"
      className={`aspect-[3/2] overflow-hidden rounded-lg ${className}`}
    >
      <Photo src={src} alt={alt} />
    </Motion>
  );
}
