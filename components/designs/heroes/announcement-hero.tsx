import {
  HeroCopy,
  HeroPhoto,
  HeroNews,
  type HeroProps,
  type HeroImageProps,
  type HeroNewsItem,
} from "./hero-primitives";
export function AnnouncementHero(props: HeroProps & HeroImageProps & { news: HeroNewsItem }) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-announcement ${props.className ?? ""}`}>
        <div className="hj-announcement-main">
          <HeroPhoto {...props} />
          <div className="hj-announcement-copy">
            <HeroCopy {...props} />
            {props.children}
          </div>
        </div>
        <HeroNews news={props.news} />
      </section>
    </div>
  );
}
