import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";

export function HotelHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-hotel ${props.className ?? ""}`}>
        <div className="hj-hotel-photo">
          <HeroPhoto {...props} />
        </div>
        <div className="hj-hotel-copy">
          <HeroCopy {...props} />
        </div>
      </section>
    </div>
  );
}
