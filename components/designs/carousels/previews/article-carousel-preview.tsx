import { ArticleCarousel } from "../article-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function ArticleCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <ArticleCarousel />
    </CarouselPreviewFrame>
  );
}
