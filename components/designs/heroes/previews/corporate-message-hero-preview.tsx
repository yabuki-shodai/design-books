import { HeroThumbnail } from "./hero-thumbnail";
import { CorporateMessageHero } from "../corporate-message-hero";
import { samples } from "./sample-data";
export function CorporateMessageHeroPreview() {
  return (
    <CorporateMessageHero
      {...samples["corporate-message"]}
      {...{ imageSrc: "/heroes/meeting.jpg", imageAlt: "明るいオフィスで資料を確認する人たち" }}
    >
      <p>
        創業・事業計画
        <br />
        経理・労務
        <br />
        事業承継
      </p>
    </CorporateMessageHero>
  );
}
export function CorporateMessageHeroThumbnail() {
  return <HeroThumbnail id="corporate-message-hero" />;
}
