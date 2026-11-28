import { FeatureSwitchAnimation } from "../feature-switch-animation";
import { PreviewFrame, ProductScreen } from "./preview-parts";
export function FeatureSwitchAnimationPreview() {
  return (
    <PreviewFrame wide>
      <FeatureSwitchAnimation
        items={["チームの状況", "プロジェクト", "レポート"].map((label, i) => ({
          label,
          content: <ProductScreen tab={i} />,
        }))}
      />
    </PreviewFrame>
  );
}
