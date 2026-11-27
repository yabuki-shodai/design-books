import { ProductGalleryCarousel } from "../product-gallery-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function ProductGalleryCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <ProductGalleryCarousel />
    </CarouselPreviewFrame>
  );
}
