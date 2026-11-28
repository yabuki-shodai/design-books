import { HeroCarousel } from "../hero-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function HeroCarouselPreview() {
  return (
    <CarouselPreviewFrame fullWidth>
      <HeroCarousel />
    </CarouselPreviewFrame>
  );
}
