import { ProductMockupAnimation } from "../product-mockup-animation";
import { PreviewFrame, ProductScreen } from "./preview-parts";
export function ProductMockupAnimationPreview() {
  return (
    <PreviewFrame wide>
      <ProductMockupAnimation className="grid gap-6 md:grid-cols-2">
        <ProductScreen />
        <div className="pt-10">
          <ProductScreen tab={2} compact />
        </div>
      </ProductMockupAnimation>
    </PreviewFrame>
  );
}
