import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";
export function ProductLaunchHero(
  props: HeroProps & HeroImageProps & { productName?: string; price?: string },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-product ${props.className ?? ""}`}>
        <div className="hj-product-copy">
          <HeroCopy {...props} />
          <div className="hj-product-spec">
            <p>{props.productName}</p>
            <p>{props.price}</p>
            {props.children}
          </div>
        </div>
        <div className="hj-product-photo">
          <HeroPhoto {...props} />
        </div>
      </section>
    </div>
  );
}
