import { BlurRevealAnimation } from "../blur-reveal-animation";
import { PreviewFrame, RevealIntro, RevealTail, Photo, ServiceContent } from "./preview-parts";
export function BlurRevealAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <PreviewFrame wide>
        <BlurRevealAnimation>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <ServiceContent />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <Photo />
            </div>
          </div>
        </BlurRevealAnimation>
      </PreviewFrame>
      <RevealTail />
    </>
  );
}
