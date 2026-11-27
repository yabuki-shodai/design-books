import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselEventSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "event-0",
    label: "UIデザイン勉強会",
    content: (
      <CarouselEventSlide month="12" day="5" title="UIデザイン勉強会" venue="オンライン開催" />
    ),
  },
  {
    id: "event-1",
    label: "フロントエンド相談会",
    content: (
      <CarouselEventSlide month="12" day="12" title="フロントエンド相談会" venue="東京・丸の内" />
    ),
  },
  {
    id: "event-2",
    label: "プロダクト改善ワークショップ",
    content: (
      <CarouselEventSlide
        month="12"
        day="19"
        title="プロダクト改善ワークショップ"
        venue="オンライン開催"
      />
    ),
  },
  {
    id: "event-3",
    label: "年末交流会",
    content: <CarouselEventSlide month="12" day="26" title="年末交流会" venue="東京・渋谷" />,
  },
];

export function EventCarousel({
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
