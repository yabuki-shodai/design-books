import { GeometricFloatAnimation } from "../geometric-float-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function GeometricFloatAnimationPreview() {
  return (
    <PreviewFrame wide>
      <GeometricFloatAnimation>
        <CompanyCopy />
      </GeometricFloatAnimation>
    </PreviewFrame>
  );
}
