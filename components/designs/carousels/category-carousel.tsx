import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselCategorySlide } from "./carousel-content";
import {
  LayoutTemplate,
  Table2,
  GalleryHorizontal,
  ListChecks,
  AppWindow,
  Type,
} from "lucide-react";

const defaultSlides: CarouselSlide[] = [
  {
    id: "layout",
    label: "レイアウト",
    content: (
      <CarouselCategorySlide
        title="レイアウト"
        href="/categories/layout"
        icon={<LayoutTemplate />}
      />
    ),
  },
  {
    id: "table",
    label: "テーブル",
    content: <CarouselCategorySlide title="テーブル" href="/categories/table" icon={<Table2 />} />,
  },
  {
    id: "carousel",
    label: "カルーセル",
    content: (
      <CarouselCategorySlide
        title="カルーセル"
        href="/categories/carousel"
        icon={<GalleryHorizontal />}
      />
    ),
  },
  {
    id: "form",
    label: "フォーム",
    content: (
      <CarouselCategorySlide title="フォーム" href="/categories/form" icon={<ListChecks />} />
    ),
  },
  {
    id: "modal",
    label: "モーダル",
    content: (
      <CarouselCategorySlide title="モーダル" href="/categories/modal" icon={<AppWindow />} />
    ),
  },
  {
    id: "typography",
    label: "タイポグラフィ",
    content: (
      <CarouselCategorySlide title="タイポグラフィ" href="/categories/typography" icon={<Type />} />
    ),
  },
];

export function CategoryCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="multi"
      slidesToShow={4}
      navigation="progress"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
