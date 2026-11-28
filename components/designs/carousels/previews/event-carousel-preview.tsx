import { EventCarousel } from "../event-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function EventCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <EventCarousel />
    </CarouselPreviewFrame>
  );
}
