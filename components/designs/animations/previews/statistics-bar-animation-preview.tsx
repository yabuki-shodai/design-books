import { StatisticsBarAnimation } from "../statistics-bar-animation";
import { PreviewFrame } from "./preview-parts";
import { TrustNote } from "../content";
export function StatisticsBarAnimationPreview() {
  return (
    <PreviewFrame>
      <TrustNote />
      <h2 className="mb-7 text-xl font-semibold">導入チームの広がり</h2>
      <StatisticsBarAnimation
        items={[
          { label: "2023年", value: 320 },
          { label: "2024年", value: 580 },
          { label: "2025年", value: 940 },
          { label: "2026年", value: 1280 },
        ]}
      />
    </PreviewFrame>
  );
}
