import { LightSweepAnimation } from "../light-sweep-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function LightSweepAnimationPreview() {
  return (
    <PreviewFrame wide>
      <LightSweepAnimation>
        <CompanyCopy />
      </LightSweepAnimation>
    </PreviewFrame>
  );
}
