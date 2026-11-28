import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselTeamSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "team-0",
    label: "yabuki shodai",
    content: (
      <CarouselTeamSlide name="yabuki shodai" initials="YS" role="フロントエンドエンジニア" />
    ),
  },
  {
    id: "team-1",
    label: "佐藤 健",
    content: <CarouselTeamSlide name="佐藤 健" initials="KS" role="バックエンドエンジニア" />,
  },
  {
    id: "team-2",
    label: "鈴木 美咲",
    content: <CarouselTeamSlide name="鈴木 美咲" initials="MS" role="プロダクトデザイナー" />,
  },
  {
    id: "team-3",
    label: "田中 直樹",
    content: <CarouselTeamSlide name="田中 直樹" initials="NT" role="プロジェクトマネージャー" />,
  },
];

export function TeamCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="cards"
      slidesToShow={3}
      navigation="dots"
      {...props}
      className={` ${className}`}
    />
  );
}
