import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselProductSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "canvas",
    label: "キャンバストート",
    content: <CarouselProductSlide name="キャンバストート" price={4800} />,
  },
  {
    id: "shoulder",
    label: "ショルダートート",
    content: <CarouselProductSlide name="ショルダートート" price={6800} />,
  },
  {
    id: "mini",
    label: "ミニトート",
    content: <CarouselProductSlide name="ミニトート" price={2800} />,
  },
  {
    id: "daily",
    label: "デイリートート",
    content: <CarouselProductSlide name="デイリートート" price={3800} />,
  },
  {
    id: "work",
    label: "ワークトート",
    content: <CarouselProductSlide name="ワークトート" price={7800} />,
  },
  {
    id: "travel",
    label: "トラベルトート",
    content: <CarouselProductSlide name="トラベルトート" price={9800} />,
  },
];

export function ProductCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="cards"
      slidesToShow={3}
      navigation="progress"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
