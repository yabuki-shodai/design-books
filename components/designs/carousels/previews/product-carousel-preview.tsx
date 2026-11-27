import { ProductCarousel } from "../product-carousel";
import { CarouselPreviewFrame } from "./carousel-preview-frame";

export function ProductCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <ProductCarousel />
    </CarouselPreviewFrame>
  );
}
