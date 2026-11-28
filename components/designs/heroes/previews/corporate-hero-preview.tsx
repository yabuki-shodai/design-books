import { HeroThumbnail } from "./hero-thumbnail";
import { CorporateHero } from "../corporate-hero";
import { samples, photos } from "./sample-data";
export function CorporateHeroPreview() {
  return <CorporateHero animate {...samples["corporate"]} {...photos.architecture}></CorporateHero>;
}
export function CorporateHeroThumbnail() {
  return <HeroThumbnail id="corporate-hero" />;
}
