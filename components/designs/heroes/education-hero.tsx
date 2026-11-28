import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";

export function EducationHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-education ${props.className ?? ""}`}>
        <div className="hj-education-intro">
          <HeroCopy {...props} />
          <div className="hj-education-date">{props.children}</div>
        </div>
        <div className="hj-education-photo">
          <HeroPhoto {...props} />
        </div>
      </section>
    </div>
  );
}
