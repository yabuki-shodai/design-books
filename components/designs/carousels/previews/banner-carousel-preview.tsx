import { BannerCarousel } from "../banner-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function BannerCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <BannerCarousel />
    </CarouselPreviewFrame>
  );
}
