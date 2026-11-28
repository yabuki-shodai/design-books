import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";
export function RealEstateHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-estate ${props.className ?? ""}`}>
        <div className="hj-estate-photo">
          <HeroPhoto {...props} />
        </div>
        <div className="hj-estate-copy">
          <HeroCopy {...props} />
          {props.children}
        </div>
      </section>
    </div>
  );
}
