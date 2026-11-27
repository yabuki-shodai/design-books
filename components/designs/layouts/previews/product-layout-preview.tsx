import { ProductLayout } from "../product-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function ProductLayoutPreview() {
  return (
    <PreviewFrame label="商品詳細画面レイアウト">
      <ProductLayout
        gallery={
          <div className="space-y-3">
            <PreviewBlock className="h-52" />
            <div className="grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((index) => (
                <PreviewBlock key={index} className="h-10" />
              ))}
            </div>
          </div>
        }
        related={
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <PreviewBlock key={index} className="h-16" />
            ))}
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewBlock className="h-5 w-4/5" />
          <PreviewBlock className="h-4 w-1/3 bg-neutral-200" />
          <PreviewLines count={4} />
          <div className="flex gap-3">
            {[0, 1, 2].map((index) => (
              <PreviewBlock
                key={index}
                className="h-7 w-7 rounded-full border border-neutral-200"
              />
            ))}
          </div>
          <PreviewBlock className="h-9 bg-neutral-200" />
        </div>
      </ProductLayout>
    </PreviewFrame>
  );
}
