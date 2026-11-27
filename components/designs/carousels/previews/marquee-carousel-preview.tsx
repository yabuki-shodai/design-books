import { MarqueeCarousel } from "../marquee-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function MarqueeCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <MarqueeCarousel />
    </CarouselPreviewFrame>
  );
}
