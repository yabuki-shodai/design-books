import { HeroThumbnail } from "./hero-thumbnail";
import { RecruitmentHero } from "../recruitment-hero";
import { samples, photos } from "./sample-data";
import { SampleAction } from "./sample-action";
function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <RecruitmentHero {...samples.recruitment} {...photos.people}>
      <div className="hj-recruitment-links">
        <SampleAction
          staticPreview={staticPreview}
          label="新卒採用 2027"
          title="新卒採用"
          description="営業・企画・事務職の採用案内です。応募は受け付けていません。"
        />
        <SampleAction
          staticPreview={staticPreview}
          label="キャリア採用"
          title="キャリア採用"
          description="募集職種や働き方の紹介です。応募は受け付けていません。"
        />
      </div>
    </RecruitmentHero>
  );
}
export function RecruitmentHeroPreview() {
  return <Sample />;
}
export function RecruitmentHeroThumbnail() {
  return <HeroThumbnail id="recruitment-hero" />;
}
