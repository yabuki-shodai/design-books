import { HeroThumbnail } from "./hero-thumbnail";
import { RestaurantHero } from "../restaurant-hero";
import { samples } from "./sample-data";
import { SampleAction } from "./sample-action";
function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <RestaurantHero
      {...samples.restaurant}
      imageSrc="/heroes/ramen.jpg"
      imageAlt="海苔と卵を添えたラーメンの一杯"
    >
      <SampleAction
        staticPreview={staticPreview}
        label="おしながき"
        title="おしながき"
        description="醤油らーめん 900円、味玉らーめん 1,050円。いずれも税込価格です。"
      />
    </RestaurantHero>
  );
}
export function RestaurantHeroPreview() {
  return <Sample />;
}
export function RestaurantHeroThumbnail() {
  return <HeroThumbnail id="restaurant-hero" />;
}
