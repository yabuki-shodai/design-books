import { HeroThumbnail } from "./hero-thumbnail";
import { ManufacturingHero } from "../manufacturing-hero";
import { samples, photos } from "./sample-data";
export function ManufacturingHeroPreview() {
  return <ManufacturingHero {...samples["manufacturing"]} {...photos.factory}></ManufacturingHero>;
}
export function ManufacturingHeroThumbnail() {
  return <HeroThumbnail id="manufacturing-hero" />;
}
