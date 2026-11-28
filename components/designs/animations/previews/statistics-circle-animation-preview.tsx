import { StatisticsCircleAnimation } from "../statistics-circle-animation";
import { PreviewFrame } from "./preview-parts";
import { TrustNote } from "../content";
export function StatisticsCircleAnimationPreview() {
  return (
    <PreviewFrame>
      <TrustNote />
      <StatisticsCircleAnimation value={96} label="利用満足度" />
    </PreviewFrame>
  );
}
