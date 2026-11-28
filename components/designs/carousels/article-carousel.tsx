import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselImageSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "article-0",
    label: "集中できる作業環境の整え方",
    content: (
      <CarouselImageSlide
        src="/carousels/office-1.svg"
        title="集中できる作業環境の整え方"
        subtitle="2026年11月25日"
        href="/categories/list"
        variant="article"
      />
    ),
  },
  {
    id: "article-1",
    label: "チームで使う会議室の選び方",
    content: (
      <CarouselImageSlide
        src="/carousels/office-2.svg"
        title="チームで使う会議室の選び方"
        subtitle="2026年11月24日"
        href="/categories/list"
        variant="article"
      />
    ),
  },
  {
    id: "article-2",
    label: "オフィス見学会を開催しました",
    content: (
      <CarouselImageSlide
        src="/carousels/office-3.svg"
        title="オフィス見学会を開催しました"
        subtitle="2026年11月23日"
        href="/categories/list"
        variant="article"
      />
    ),
  },
  {
    id: "article-3",
    label: "オンライン会議の準備",
    content: (
      <CarouselImageSlide
        src="/carousels/office-1.svg"
        title="オンライン会議の準備"
        subtitle="2026年11月22日"
        href="/categories/list"
        variant="article"
      />
    ),
  },
  {
    id: "article-4",
    label: "新しい働き方と空間づくり",
    content: (
      <CarouselImageSlide
        src="/carousels/office-2.svg"
        title="新しい働き方と空間づくり"
        subtitle="2026年11月21日"
        href="/categories/list"
        variant="article"
      />
    ),
  },
  {
    id: "article-5",
    label: "休憩スペースの活用事例",
    content: (
      <CarouselImageSlide
        src="/carousels/office-3.svg"
        title="休憩スペースの活用事例"
        subtitle="2026年11月20日"
        href="/categories/list"
        variant="article"
      />
    ),
  },
];

export function ArticleCarousel({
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
