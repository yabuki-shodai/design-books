import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";

export function ManufacturingHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-manufacturing ${props.className ?? ""}`}>
        <div className="hj-manufacturing-photo">
          <HeroPhoto {...props} />
        </div>
        <div className="hj-manufacturing-copy">
          <HeroCopy {...props} />
          {props.children}
        </div>
      </section>
    </div>
  );
}
