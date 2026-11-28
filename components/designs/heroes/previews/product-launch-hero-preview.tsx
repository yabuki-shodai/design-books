import { HeroThumbnail } from "./hero-thumbnail";
import { ProductLaunchHero } from "../product-launch-hero";
import { samples, photos } from "./sample-data";
import { SampleAction } from "./sample-action";
function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <ProductLaunchHero
      {...samples["product-launch"]}
      {...photos.product}
      productName="ワイヤレスヘッドホン H-01"
      price="12,800円（税込）"
    >
      <SampleAction
        staticPreview={staticPreview}
        label="製品仕様を見る"
        title="H-01 製品仕様"
        description="オーバーイヤー型・ワイヤレス接続。製品と仕様はデザイン確認用の架空のものです。"
      />
    </ProductLaunchHero>
  );
}
export function ProductLaunchHeroPreview() {
  return <Sample />;
}
export function ProductLaunchHeroThumbnail() {
  return <HeroThumbnail id="product-launch-hero" />;
}
