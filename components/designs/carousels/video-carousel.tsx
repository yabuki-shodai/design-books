import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselVideoSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "video-0",
    label: "背景映像 01",
    content: <CarouselVideoSlide title="背景映像 01" poster="/carousels/office-1.svg" />,
  },
  {
    id: "video-1",
    label: "背景映像 02",
    content: <CarouselVideoSlide title="背景映像 02" poster="/carousels/office-2.svg" />,
  },
  {
    id: "video-2",
    label: "背景映像 03",
    content: <CarouselVideoSlide title="背景映像 03" poster="/carousels/office-3.svg" />,
  },
];

export function VideoCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      navigation="pagination"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
