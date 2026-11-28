import { GradientFlowAnimation } from "../gradient-flow-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function GradientFlowAnimationPreview() {
  return (
    <PreviewFrame wide>
      <GradientFlowAnimation>
        <CompanyCopy />
      </GradientFlowAnimation>
    </PreviewFrame>
  );
}
