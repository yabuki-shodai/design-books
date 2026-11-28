import { MilestoneAnimation } from "../milestone-animation";
import { PreviewFrame } from "./preview-parts";
import { TrustNote } from "../content";
export function MilestoneAnimationPreview() {
  return (
    <PreviewFrame>
      <TrustNote />
      <MilestoneAnimation
        items={[
          { year: "2020", text: "小さなチームで、サービスづくりを始めました。" },
          { year: "2023", text: "チーム向けの情報共有サービスを公開しました。" },
          { year: "2026", text: "働き方の選択肢を、さらに広げていきます。" },
        ]}
      />
    </PreviewFrame>
  );
}
