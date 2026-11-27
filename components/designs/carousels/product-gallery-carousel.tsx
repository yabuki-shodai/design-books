import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { ProductIllustration } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "front",
    label: "正面",
    thumbnailContent: <ProductIllustration />,
    content: (
      <figure className="overflow-hidden rounded-xl border border-neutral-200">
        <div className="aspect-[4/3]">
          <ProductIllustration />
        </div>
        <figcaption className="bg-white p-4 text-sm">正面</figcaption>
      </figure>
    ),
  },
  {
    id: "inside",
    label: "内側・ポケット",
    thumbnailContent: <ProductIllustration detail />,
    content: (
      <figure className="overflow-hidden rounded-xl border border-neutral-200">
        <div className="aspect-[4/3]">
          <ProductIllustration detail />
        </div>
        <figcaption className="bg-white p-4 text-sm">内側・ポケット</figcaption>
      </figure>
    ),
  },
  {
    id: "side",
    label: "背面",
    thumbnailContent: <ProductIllustration />,
    content: (
      <figure className="overflow-hidden rounded-xl border border-neutral-200">
        <div className="aspect-[4/3] -scale-x-100">
          <ProductIllustration />
        </div>
        <figcaption className="bg-white p-4 text-sm">背面</figcaption>
      </figure>
    ),
  },
];

export function ProductGalleryCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      navigation="thumbnails"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
