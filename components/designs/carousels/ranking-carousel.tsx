import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselProductSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "canvas",
    label: "キャンバストート",
    content: <CarouselProductSlide name="キャンバストート" price={4800} rank={1} />,
  },
  {
    id: "shoulder",
    label: "ショルダートート",
    content: <CarouselProductSlide name="ショルダートート" price={6800} rank={2} />,
  },
  {
    id: "mini",
    label: "ミニトート",
    content: <CarouselProductSlide name="ミニトート" price={2800} rank={3} />,
  },
  {
    id: "daily",
    label: "デイリートート",
    content: <CarouselProductSlide name="デイリートート" price={3800} rank={4} />,
  },
  {
    id: "work",
    label: "ワークトート",
    content: <CarouselProductSlide name="ワークトート" price={7800} rank={5} />,
  },
  {
    id: "travel",
    label: "トラベルトート",
    content: <CarouselProductSlide name="トラベルトート" price={9800} rank={6} />,
  },
];

export function RankingCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="cards"
      slidesToShow={3}
      navigation="pagination"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
