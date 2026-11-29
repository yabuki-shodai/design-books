import { useId } from "react";
import { ScrollIndicatorAnimation } from "../scroll-indicator-animation";
import { PreviewFrame, CompanyCopy, ServiceContent } from "./preview-parts";
export function ScrollIndicatorAnimationPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame wide>
      <div className="flex min-h-[75svh] flex-col justify-center gap-12">
        <CompanyCopy />
        <ScrollIndicatorAnimation href={`#${instanceId}-animation-about`} />
      </div>
      <section
        id={`${instanceId}-animation-about`}
        className="min-h-[80svh] border-t border-slate-200 py-16"
      >
        <ServiceContent title="わたしたちの取り組み" />
      </section>
    </PreviewFrame>
  );
}
