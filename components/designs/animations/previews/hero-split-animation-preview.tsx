import { HeroSplitAnimation } from "../hero-split-animation";
import { CompanyCopy, Photo } from "./preview-parts";
export function HeroSplitAnimationPreview() {
  return (
    <HeroSplitAnimation
      visual={
        <div className="aspect-[4/3] overflow-hidden rounded-xl">
          <Photo />
        </div>
      }
    >
      <CompanyCopy />
    </HeroSplitAnimation>
  );
}
