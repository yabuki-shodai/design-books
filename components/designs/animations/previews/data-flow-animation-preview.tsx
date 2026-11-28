import { DataFlowAnimation } from "../data-flow-animation";
import { PreviewFrame } from "./preview-parts";
export function DataFlowAnimationPreview() {
  return (
    <PreviewFrame wide>
      <DataFlowAnimation from="チームの入力" to="集約レポート" />
      <p className="mt-7 text-sm leading-7 text-slate-600">
        日々の入力を自動でまとめ、チームの状況を把握しやすくします。
      </p>
    </PreviewFrame>
  );
}
