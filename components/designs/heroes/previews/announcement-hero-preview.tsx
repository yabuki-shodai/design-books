import { HeroThumbnail } from "./hero-thumbnail";
import { AnnouncementHero } from "../announcement-hero";
import { photos } from "./sample-data";
import { SampleAction } from "./sample-action";
function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <AnnouncementHero
      title={
        <>
          週末は、
          <br />
          富士のふもとへ。
        </>
      }
      subtitle="富士の旅案内"
      description="山を眺めて、まちを歩く。"
      {...photos.travel}
      news={{ date: "2026-11-01", text: "秋の散策コースをご紹介します。" }}
      primaryAction={undefined}
    >
      <SampleAction
        staticPreview={staticPreview}
        label="散策コースを探す"
        title="富士の散策コース"
        description="湖畔の散歩、まち歩き、展望スポットなどの特集に利用できます。"
      />
    </AnnouncementHero>
  );
}
export function AnnouncementHeroPreview() {
  return <Sample />;
}
export function AnnouncementHeroThumbnail() {
  return <HeroThumbnail id="announcement-hero" />;
}
