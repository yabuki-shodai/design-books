import { FeatureHighlightAnimation } from "../feature-highlight-animation";
import { PreviewFrame, ProductScreen } from "./preview-parts";
export function FeatureHighlightAnimationPreview() {
  return (
    <PreviewFrame wide>
      <FeatureHighlightAnimation label="チームの進捗を、ひと目で確認">
        <ProductScreen />
      </FeatureHighlightAnimation>
    </PreviewFrame>
  );
}
