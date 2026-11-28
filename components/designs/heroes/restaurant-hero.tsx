import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";
export function RestaurantHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-restaurant ${props.className ?? ""}`}>
        <div className="hj-restaurant-photo">
          <HeroPhoto {...props} />
        </div>
        <div className="hj-restaurant-copy">
          <HeroCopy {...props} />
          {props.children}
        </div>
      </section>
    </div>
  );
}
