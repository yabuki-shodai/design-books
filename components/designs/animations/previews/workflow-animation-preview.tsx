import { WorkflowAnimation } from "../workflow-animation";
import { PreviewFrame } from "./preview-parts";
export function WorkflowAnimationPreview() {
  return (
    <PreviewFrame wide>
      <h2 className="mb-10 text-2xl font-semibold">はじめの一歩は、シンプルに。</h2>
      <WorkflowAnimation
        steps={[
          "必要な情報を登録し、チームのワークスペースをつくります。",
          "メンバーを招待し、進行中のプロジェクトを共有します。",
          "状況を振り返り、次のアクションにつなげます。",
        ]}
      />
    </PreviewFrame>
  );
}
