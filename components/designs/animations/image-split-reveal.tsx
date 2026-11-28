import { Motion } from "./motion";
import { Photo } from "./content";
import type { ImageAnimationProps } from "./image-props";
export function ImageSplitReveal({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <Motion
      {...props}
      group
      effect="up"
      distance={70}
      staggerDelay={140}
      className={`relative aspect-[3/2] overflow-hidden rounded-lg ${className}`}
    >
      <Photo src={src} alt={alt} className="opacity-0" />
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            data-motion-item
            style={{
              backgroundImage: `url("${src}")`,
              backgroundSize: "300% 100%",
              backgroundPosition: `${i * 50}% 50%`,
            }}
          />
        ))}
      </div>
    </Motion>
  );
}
