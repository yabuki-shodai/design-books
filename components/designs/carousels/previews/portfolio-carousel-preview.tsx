import { PortfolioCarousel } from "../portfolio-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function PortfolioCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <PortfolioCarousel />
    </CarouselPreviewFrame>
  );
}
