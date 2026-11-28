import { AchievementCountUp } from "../achievement-count-up";
import { PreviewFrame } from "./preview-parts";
import { TrustNote } from "../content";
export function AchievementCountUpPreview() {
  return (
    <PreviewFrame wide>
      <TrustNote />
      <div className="grid gap-8 sm:grid-cols-3">
        {[
          { end: 1280, suffix: "社", label: "導入企業" },
          { end: 48000, suffix: "人", label: "利用者" },
          { end: 98, suffix: "%", label: "継続利用率" },
        ].map((item) => (
          <div key={item.label} className="border-t border-slate-200 pt-6">
            <AchievementCountUp end={item.end} suffix={item.suffix} />
            <p className="mt-4 text-sm text-slate-600">{item.label}</p>
          </div>
        ))}
      </div>
    </PreviewFrame>
  );
}
