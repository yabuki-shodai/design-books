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
  {
    id: "private",
    label: "個室ブース",
    thumbnail: { src: "/carousels/office-1.svg", alt: "個室ブース" },
    content: (
      <CarouselImageSlide src="/carousels/office-1.svg" title="個室ブース" variant="photo" />
    ),
  },
  {
    id: "shared",
    label: "共用デスク",
    thumbnail: { src: "/carousels/office-2.svg", alt: "共用デスク" },
    content: (
      <CarouselImageSlide src="/carousels/office-2.svg" title="共用デスク" variant="photo" />
    ),
  },
  {
    id: "relax",
    label: "休憩スペース",
    thumbnail: { src: "/carousels/office-3.svg", alt: "休憩スペース" },
    content: (
      <CarouselImageSlide src="/carousels/office-3.svg" title="休憩スペース" variant="photo" />
    ),
  },
];

export function ScrollSnapCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="multi"
      showScrollbar
      navigation="none"
      showArrows={false}
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
