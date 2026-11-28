import { HeroThumbnail } from "./hero-thumbnail";
import { EducationHero } from "../education-hero";
import { samples, photos } from "./sample-data";
export function EducationHeroPreview() {
  return (
    <EducationHero {...samples["education"]} {...photos.classroom}>
      <p>
        入学相談会
        <br />
        <strong>12.12</strong> 土曜日
        <br />
        オンラインでも参加できます
      </p>
    </EducationHero>
  );
}
export function EducationHeroThumbnail() {
  return <HeroThumbnail id="education-hero" />;
}
