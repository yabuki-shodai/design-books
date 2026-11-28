import { IntegrationAnimation } from "../integration-animation";
import { PreviewFrame } from "./preview-parts";
export function IntegrationAnimationPreview() {
  return (
    <PreviewFrame wide>
      <IntegrationAnimation
        center="SAMPLE WORKS（デモ）"
        services={["メール", "カレンダー", "ストレージ", "チャット"]}
      />
    </PreviewFrame>
  );
}
