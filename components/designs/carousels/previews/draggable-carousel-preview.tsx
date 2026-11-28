import { DraggableCarousel } from "../draggable-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function DraggableCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <DraggableCarousel />
    </CarouselPreviewFrame>
  );
}
