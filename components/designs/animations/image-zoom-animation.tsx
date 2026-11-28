import { Motion } from "./motion";
import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
export function ImageZoomAnimation({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <div className={`aspect-[3/2] overflow-hidden rounded-lg ${className}`}>
      <Motion
        distance={0}
        duration={9000}
        repeat
        {...props}
        effect="backgroundZoom"
        className="h-full"
      >
        <Photo src={src} alt={alt} />
      </Motion>
    </div>
  );
}
