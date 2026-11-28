import { BackToTopAnimation } from "../back-to-top-animation";
import { PreviewFrame, CompanyCopy, ServiceContent } from "./preview-parts";
export function BackToTopAnimationPreview() {
  return (
    <PreviewFrame wide>
      <section
        id="animation-page-top"
        tabIndex={-1}
        className="rounded focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <CompanyCopy />
      </section>
      <section className="flex min-h-[130svh] items-center">
        <ServiceContent title="チームの変化を、ともにつくる。" />
      </section>
      <div className="flex justify-end">
        <BackToTopAnimation targetId="animation-page-top" />
      </div>
    </PreviewFrame>
  );
}
