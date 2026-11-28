import { CircleExpandAnimation } from "../circle-expand-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function CircleExpandAnimationPreview() {
  return (
    <PreviewFrame wide>
      <CircleExpandAnimation>
        <CompanyCopy />
      </CircleExpandAnimation>
    </PreviewFrame>
  );
}
