import { ConnectionLineAnimation } from "../connection-line-animation";
import { PreviewFrame } from "./preview-parts";
export function ConnectionLineAnimationPreview() {
  return (
    <PreviewFrame>
      <ConnectionLineAnimation labels={["顧客管理", "プロジェクト", "分析レポート"]} />
    </PreviewFrame>
  );
}
