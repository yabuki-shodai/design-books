import { Motion } from "./motion";
import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
export function ImageOverlayReveal({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <div className={`relative aspect-[3/2] overflow-hidden rounded-lg ${className}`}>
      <Photo src={src} alt={alt} />
      <Motion
        {...props}
        effect="overlay"
        className="pointer-events-none absolute inset-0 translate-x-[101%] bg-teal-800"
      >
        <span />
      </Motion>
    </div>
  );
}
