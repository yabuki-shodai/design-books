import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselBannerSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "winter",
    label: "冬のキャンペーン",
    content: (
      <CarouselBannerSlide label="期間限定" title="冬のキャンペーン" period="12月1日〜12月25日" />
    ),
  },
  {
    id: "trial",
    label: "無料体験受付",
    content: (
      <CarouselBannerSlide label="はじめての方へ" title="14日間の無料体験" period="随時受付" />
    ),
  },
  {
    id: "event",
    label: "オンライン相談会",
    content: <CarouselBannerSlide label="オンライン開催" title="導入相談会" period="毎週金曜日" />,
  },
];

export function BannerCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      navigation="dots"
      showArrows={false}
      {...props}
      className={` ${className}`}
    />
  );
}
