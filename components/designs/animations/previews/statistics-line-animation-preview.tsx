import { StatisticsLineAnimation } from "../statistics-line-animation";
import { PreviewFrame } from "./preview-parts";
import { TrustNote } from "../content";
export function StatisticsLineAnimationPreview() {
  return (
    <PreviewFrame>
      <TrustNote />
      <h2 className="mb-7 text-xl font-semibold">利用者数の推移</h2>
      <StatisticsLineAnimation
        labels={["2023年", "2024年", "2025年", "2026年"]}
        values={[1200, 2400, 3100, 4800]}
      />
    </PreviewFrame>
  );
}
