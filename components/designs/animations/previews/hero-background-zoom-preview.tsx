import { HeroBackgroundZoom } from "../hero-background-zoom";
import { CompanyCopy, sampleImages } from "./preview-parts";
export function HeroBackgroundZoomPreview() {
  return (
    <HeroBackgroundZoom src={sampleImages[1]} alt="自然光の入るオフィスを描いたイラスト">
      <CompanyCopy />
    </HeroBackgroundZoom>
  );
}
