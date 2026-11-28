import { Motion } from "./motion";
import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
export function ImagePanAnimation({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <div className={`aspect-[3/2] overflow-hidden rounded-lg ${className}`}>
      <Motion duration={11000} repeat {...props} effect="pan" className="h-full">
        <Photo src={src} alt={alt} />
      </Motion>
    </div>
  );
}
