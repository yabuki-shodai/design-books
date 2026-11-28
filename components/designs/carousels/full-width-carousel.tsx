import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselImageSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "meeting",
    label: "ミーティングルーム",
    thumbnail: { src: "/carousels/office-1.svg", alt: "ミーティングルーム" },
    content: (
      <CarouselImageSlide src="/carousels/office-1.svg" title="ミーティングルーム" variant="hero" />
    ),
  },
  {
    id: "work",
    label: "ワークスペース",
    thumbnail: { src: "/carousels/office-2.svg", alt: "ワークスペース" },
    content: (
      <CarouselImageSlide src="/carousels/office-2.svg" title="ワークスペース" variant="hero" />
    ),
  },
  {
    id: "lounge",
    label: "ラウンジ",
    thumbnail: { src: "/carousels/office-3.svg", alt: "ラウンジ" },
    content: <CarouselImageSlide src="/carousels/office-3.svg" title="ラウンジ" variant="hero" />,
  },
];

export function FullWidthCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="full"
      navigation="dots"
      showArrows={false}
      {...props}
      className={` ${className}`}
    />
  );
}
