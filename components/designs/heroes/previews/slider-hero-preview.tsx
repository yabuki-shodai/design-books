import { HeroThumbnail } from "./hero-thumbnail";
import { SliderHero, type HeroSlide } from "../slider-hero";
import { photos } from "./sample-data";
const slides: HeroSlide[] = [
  {
    ...photos.ryokan,
    title: (
      <>
        庭を眺めて、
        <br />
        のんびりと。
      </>
    ),
    subtitle: "宿 こもれび",
  },
  {
    ...photos.house,
    title: (
      <>
        庭を眺めて、
        <br />
        季節を感じる。
      </>
    ),
    subtitle: "宿 こもれび",
  },
];
export function SliderHeroPreview() {
  return <SliderHero slides={slides} />;
}
export function SliderHeroThumbnail() {
  return <HeroThumbnail id="slider-hero" />;
}
