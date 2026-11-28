import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselReviewSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "review-1",
    label: "山田 花子のレビュー",
    content: (
      <CarouselReviewSlide
        name="山田 花子"
        role="営業・30代"
        rating={5}
        text="予約の変更がスマートフォンからできるので、外出先でも確認しやすくなりました。"
      />
    ),
  },
  {
    id: "review-2",
    label: "佐藤 健のレビュー",
    content: (
      <CarouselReviewSlide
        name="佐藤 健"
        role="開発・20代"
        rating={4}
        text="必要な情報がまとまっていて、操作を迷わず進められます。チームでの共有にも便利です。"
      />
    ),
  },
  {
    id: "review-3",
    label: "鈴木 美咲のレビュー",
    content: (
      <CarouselReviewSlide
        name="鈴木 美咲"
        role="総務・30代"
        rating={5}
        text="確認メールが届くため、申し込み内容を後から見直しやすい点が助かっています。"
      />
    ),
  },
];

export function ReviewCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="cards"
      slidesToShow={2}
      gap={24}
      navigation="dots"
      {...props}
      className={` ${className}`}
    />
  );
}
