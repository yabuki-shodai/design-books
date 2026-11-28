import { LineRevealAnimation } from "../line-reveal-animation";
import { PreviewFrame, RevealIntro, RevealTail, CompanyCopy } from "./preview-parts";
export function LineRevealAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <PreviewFrame wide>
        <LineRevealAnimation>
          <CompanyCopy />
        </LineRevealAnimation>
      </PreviewFrame>
      <RevealTail />
    </>
  );
}
