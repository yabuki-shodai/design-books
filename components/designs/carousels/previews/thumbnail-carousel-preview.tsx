import { ThumbnailCarousel } from "../thumbnail-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function ThumbnailCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <ThumbnailCarousel />
    </CarouselPreviewFrame>
  );
}
