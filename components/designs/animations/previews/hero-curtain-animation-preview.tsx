import { HeroCurtainAnimation } from "../hero-curtain-animation";
import { PreviewFrame, CompanyCopy, sampleImages } from "./preview-parts";
export function HeroCurtainAnimationPreview() {
  return (
    <PreviewFrame wide>
      <div className="mb-12">
        <CompanyCopy />
      </div>
      <HeroCurtainAnimation src={sampleImages[0]} alt="山並みが重なる風景写真" />
    </PreviewFrame>
  );
}
