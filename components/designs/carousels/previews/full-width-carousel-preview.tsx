import { FullWidthCarousel } from "../full-width-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function FullWidthCarouselPreview() {
  return (
    <CarouselPreviewFrame fullWidth>
      <FullWidthCarousel />
    </CarouselPreviewFrame>
  );
}
