import { StageCarousel } from "./stage-carousel";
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
        variant="hero"
        href="/categories/form"
      />
    ),
  },
  {
    id: "work",
    label: "ワークスペース",
    thumbnail: { src: "/carousels/office-2.svg", alt: "ワークスペース" },
    content: (
      <CarouselImageSlide
        src="/carousels/office-2.svg"
        title="ワークスペース"
        variant="hero"
        href="/categories/form"
      />
    ),
  },
  {
    id: "lounge",
    label: "ラウンジ",
    thumbnail: { src: "/carousels/office-3.svg", alt: "ラウンジ" },
    content: (
      <CarouselImageSlide
        src="/carousels/office-3.svg"
        title="ラウンジ"
        variant="hero"
        href="/categories/form"
      />
    ),
  },
];

export function HeroCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <StageCarousel
      slides={slides}
      effect="fade"
      autoplay
      loop
      interval={6000}
      {...props}
      className={` ${className}`}
    />
  );
}
