import { HeroImageReveal } from "../hero-image-reveal";
import { PreviewFrame, CompanyCopy, sampleImages } from "./preview-parts";
export function HeroImageRevealPreview() {
  return (
    <PreviewFrame wide>
      <div className="mb-12">
        <CompanyCopy />
      </div>
      <HeroImageReveal src={sampleImages[0]} alt="山並みが重なる風景写真" />
    </PreviewFrame>
  );
}
