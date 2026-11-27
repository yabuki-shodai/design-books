import { MasonryLayout } from "../masonry-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

const heights = ["h-32", "h-48", "h-24", "h-40", "h-28", "h-44"];

export function MasonryLayoutPreview() {
  return (
    <PreviewFrame label="高さの異なる要素を配置するレイアウト">
      <MasonryLayout>
        {heights.map((height, index) => (
          <PreviewBlock key={index} className={`${height} p-4`}>
            <PreviewLines count={2} />
          </PreviewBlock>
        ))}
      </MasonryLayout>
    </PreviewFrame>
  );
}
