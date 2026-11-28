import { HeroCopy, HeroPhoto, type HeroImageProps, type HeroProps } from "./hero-primitives";
import { RotatingContent } from "../animations/rotating-content";
export type HeroSlide = HeroImageProps & Pick<HeroProps, "title" | "subtitle" | "description">;
export function SliderHero({
  slides,
  staticPreview = false,
  interval = 6000,
  headingLevel = 1,
  className = "",
}: {
  slides: HeroSlide[];
  staticPreview?: boolean;
  interval?: number;
  headingLevel?: HeroProps["headingLevel"];
  className?: string;
}) {
  const items = slides.map((slide, index) => (
    <div className="hj-slide" key={index}>
      <HeroPhoto {...slide} />
      <HeroCopy {...slide} headingLevel={headingLevel} />
    </div>
  ));
  return (
    <div className="hj-frame">
      <section className={`hj hj-slider ${className}`} aria-label="季節の宿だより">
        {staticPreview ? (
          items[0]
        ) : (
          <RotatingContent items={items} interval={interval} image iconControls className="hj-slideshow" />
        )}
      </section>
    </div>
  );
}
