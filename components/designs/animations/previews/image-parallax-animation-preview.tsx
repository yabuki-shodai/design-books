import { ImageParallaxAnimation } from "../image-parallax-animation";
import { RevealIntro, RevealTail, CompanyCopy, Photo, sampleImages } from "./preview-parts";
export function ImageParallaxAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <ImageParallaxAnimation>
        <div className="overflow-hidden rounded-xl">
          <div className="aspect-[16/9] overflow-hidden">
            <Photo src={sampleImages[2]} />
          </div>
          <div className="relative bg-white py-7">
            <CompanyCopy compact />
          </div>
        </div>
      </ImageParallaxAnimation>
      <RevealTail />
    </>
  );
}
