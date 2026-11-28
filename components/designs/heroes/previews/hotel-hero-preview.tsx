import { HeroThumbnail } from "./hero-thumbnail";
import { HotelHero } from "../hotel-hero";
import { samples, photos } from "./sample-data";
export function HotelHeroPreview() {
  return <HotelHero {...samples["hotel"]} {...photos.ryokan}></HotelHero>;
}
export function HotelHeroThumbnail() {
  return <HeroThumbnail id="hotel-hero" />;
}
