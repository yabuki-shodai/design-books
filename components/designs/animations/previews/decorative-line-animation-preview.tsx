import { DecorativeLineAnimation } from "../decorative-line-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function DecorativeLineAnimationPreview() {
  return (
    <PreviewFrame wide>
      <DecorativeLineAnimation>
        <CompanyCopy />
      </DecorativeLineAnimation>
    </PreviewFrame>
  );
}
