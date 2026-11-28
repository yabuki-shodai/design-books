import { VideoCarousel } from "../video-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function VideoCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <VideoCarousel />
    </CarouselPreviewFrame>
  );
}
