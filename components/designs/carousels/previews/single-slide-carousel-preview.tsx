import { SingleSlideCarousel } from "../single-slide-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function SingleSlideCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <SingleSlideCarousel />
    </CarouselPreviewFrame>
  );
}
