import { StoryCarousel } from "../story-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function StoryCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <StoryCarousel />
    </CarouselPreviewFrame>
  );
}
