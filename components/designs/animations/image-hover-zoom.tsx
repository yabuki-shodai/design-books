import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
import "./animations.css";
export function ImageHoverZoom({
  src,
  alt,
  className = "",
  duration = 550,
  disabled = false,
}: ImageAnimationProps) {
  return (
    <figure
      tabIndex={0}
      data-disabled={disabled}
      className={`animation-hover-image aspect-[3/2] overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${className}`}
      style={{ "--animation-duration": `${duration}ms` } as React.CSSProperties}
    >
      <Photo src={src} alt={alt} />
    </figure>
  );
}
