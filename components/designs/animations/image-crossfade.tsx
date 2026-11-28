import { RotatingContent } from "./rotating-content";
import { Photo } from "./content";
export function ImageCrossfade({
  images,
  interval,
  className = "",
}: {
  images: { src: string; alt: string }[];
  interval?: number;
  className?: string;
}) {
  return (
    <RotatingContent
      image
      items={images.map((i) => (
        <div key={i.src} className="aspect-[3/2] overflow-hidden rounded-lg">
          <Photo {...i} />
        </div>
      ))}
      interval={interval}
      className={className}
    />
  );
}
