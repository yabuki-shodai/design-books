import { BlobMorphAnimation } from "../blob-morph-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function BlobMorphAnimationPreview() {
  return (
    <PreviewFrame wide>
      <BlobMorphAnimation>
        <CompanyCopy />
      </BlobMorphAnimation>
    </PreviewFrame>
  );
}
