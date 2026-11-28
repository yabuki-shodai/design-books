import { StickySectionAnimation } from "../sticky-section-animation";
import { RevealIntro, RevealTail, CompanyCopy, Photo } from "./preview-parts";
export function StickySectionAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <StickySectionAnimation>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <CompanyCopy />
          <div className="aspect-[4/3] overflow-hidden rounded-xl">
            <Photo />
          </div>
        </div>
      </StickySectionAnimation>
      <RevealTail />
    </>
  );
}
