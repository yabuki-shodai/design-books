import { WaveLineAnimation } from "../wave-line-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function WaveLineAnimationPreview() {
  return (
    <PreviewFrame wide>
      <WaveLineAnimation>
        <CompanyCopy />
      </WaveLineAnimation>
    </PreviewFrame>
  );
}
