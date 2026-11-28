import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";

export function CorporateMessageHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-message ${props.className ?? ""}`}>
        <div className="hj-message-top">
          <HeroCopy {...props} />
          <div className="hj-message-detail">{props.children}</div>
        </div>
        <div className="hj-message-photo">
          <HeroPhoto {...props} />
        </div>
      </section>
    </div>
  );
}
