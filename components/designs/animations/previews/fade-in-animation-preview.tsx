import { FadeInAnimation } from "../fade-in-animation";
import { PreviewFrame, RevealIntro, RevealTail, Photo, ServiceContent } from "./preview-parts";
export function FadeInAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <PreviewFrame wide>
        <FadeInAnimation>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <ServiceContent />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <Photo />
            </div>
          </div>
        </FadeInAnimation>
      </PreviewFrame>
      <RevealTail />
    </>
  );
}
