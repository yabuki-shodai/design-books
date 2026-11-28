import { BentoGridLayout, BentoGridItem } from "../bento-grid-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function BentoGridLayoutPreview() {
  return (
    <PreviewFrame label="異なるサイズのグリッドレイアウト">
      <BentoGridLayout className="h-full">
        <BentoGridItem columnSpan={2} rowSpan={2}>
          <PreviewBlock className="h-full" />
        </BentoGridItem>
        <BentoGridItem>
          <PreviewBlock className="h-full bg-neutral-200" />
        </BentoGridItem>
        <BentoGridItem>
          <PreviewBlock className="h-full" />
        </BentoGridItem>
        <BentoGridItem columnSpan={2}>
          <PreviewBlock className="h-full bg-neutral-200" />
        </BentoGridItem>
        <BentoGridItem>
          <PreviewBlock className="h-full" />
        </BentoGridItem>
      </BentoGridLayout>
    </PreviewFrame>
  );
}
