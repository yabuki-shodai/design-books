import { StaggerAnimation } from "../stagger-animation";
import { PreviewFrame, RevealIntro, RevealTail, ServiceContent } from "./preview-parts";
export function StaggerAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <PreviewFrame wide>
        <StaggerAnimation className="grid gap-6 md:grid-cols-3">
          {["情報を整理する", "進捗を共有する", "改善につなげる"].map((title) => (
            <article key={title} className="border-t border-teal-700 pt-6">
              <ServiceContent title={title} />
            </article>
          ))}
        </StaggerAnimation>
      </PreviewFrame>
      <RevealTail />
    </>
  );
}
