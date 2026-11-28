import { LogoMarqueeAnimation } from "../logo-marquee-animation";
import { PreviewFrame } from "./preview-parts";
import { TrustNote, PartnerLogos } from "../content";
export function LogoMarqueeAnimationPreview() {
  return (
    <PreviewFrame wide>
      <TrustNote />
      <LogoMarqueeAnimation>
        <PartnerLogos />
      </LogoMarqueeAnimation>
    </PreviewFrame>
  );
}
