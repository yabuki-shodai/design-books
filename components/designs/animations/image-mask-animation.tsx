import { Motion } from "./motion";
import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
export function ImageMaskAnimation({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <div className={`aspect-[3/2] overflow-hidden rounded-lg ${className}`}>
      <Motion {...props} effect="mask" className="h-full">
        <Photo src={src} alt={alt} />
      </Motion>
    </div>
  );
}
