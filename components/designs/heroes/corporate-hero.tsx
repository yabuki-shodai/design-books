import { Motion } from "../animations/motion";
import {
  HeroCopy,
  HeroPhoto,
  HeroNews,
  type HeroProps,
  type HeroImageProps,
  type HeroNewsItem,
} from "./hero-primitives";

export function CorporateHero(
  props: HeroProps & HeroImageProps & { news: HeroNewsItem; animate?: boolean },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-corporate ${props.className ?? ""}`}>
        <div className="hj-stage">
          {props.animate ? (
            <Motion effect="fade" duration={900} className="hj-photo-reveal">
              <HeroPhoto {...props} />
            </Motion>
          ) : (
            <HeroPhoto {...props} />
          )}
          <HeroCopy {...props} />
        </div>
        <HeroNews news={props.news} />
      </section>
    </div>
  );
}
