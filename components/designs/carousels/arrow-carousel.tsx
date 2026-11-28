import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselImageSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "meeting",
    label: "ミーティングルーム",
    thumbnail: { src: "/carousels/office-1.svg", alt: "ミーティングルーム" },
    content: (
      <CarouselImageSlide
        src="/carousels/office-1.svg"
        title="ミーティングルーム"
        variant="photo"
      />
    ),
  },
  {
    id: "work",
    label: "ワークスペース",
    thumbnail: { src: "/carousels/office-2.svg", alt: "ワークスペース" },
    content: (
      <CarouselImageSlide src="/carousels/office-2.svg" title="ワークスペース" variant="photo" />
    ),
  },
  {
    id: "lounge",
    label: "ラウンジ",
    thumbnail: { src: "/carousels/office-3.svg", alt: "ラウンジ" },
    content: <CarouselImageSlide src="/carousels/office-3.svg" title="ラウンジ" variant="photo" />,
  },
];

export function ArrowCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      navigation="arrows"
      showArrows
      showDots={false}
      {...props}
      className={`relative [&_[data-carousel-controls]]:absolute [&_[data-carousel-controls]]:inset-x-4 [&_[data-carousel-controls]]:top-1/2 [&_[data-carousel-controls]]:z-20 [&_[data-carousel-controls]]:mt-0 [&_[data-carousel-controls]]:-translate-y-1/2 [&_[data-carousel-arrows]]:flex-1 [&_[data-carousel-arrows]]:justify-between ${className}`}
    />
  );
}
