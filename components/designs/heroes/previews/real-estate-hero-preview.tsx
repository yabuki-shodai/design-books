import { HeroThumbnail } from "./hero-thumbnail";
import { RealEstateHero } from "../real-estate-hero";
import { samples, photos } from "./sample-data";
import { SampleAction } from "./sample-action";
function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <RealEstateHero {...samples["real-estate"]} {...photos.house}>
      <SampleAction
        staticPreview={staticPreview}
        label="住まいの相談をする"
        title="住まいのご相談"
        description="相談フォームの入力を確認できます。実際の申し込みは送信されません。"
        form
      />
    </RealEstateHero>
  );
}
export function RealEstateHeroPreview() {
  return <Sample />;
}
export function RealEstateHeroThumbnail() {
  return <HeroThumbnail id="real-estate-hero" />;
}
