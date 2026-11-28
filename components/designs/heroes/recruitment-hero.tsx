import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";
export function RecruitmentHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-recruitment ${props.className ?? ""}`}>
        <div className="hj-recruitment-photo">
          <HeroPhoto {...props} />
        </div>
        <div className="hj-recruitment-title">
          <HeroCopy {...props} />
        </div>
        <div className="hj-recruitment-bottom">{props.children}</div>
      </section>
    </div>
  );
}
