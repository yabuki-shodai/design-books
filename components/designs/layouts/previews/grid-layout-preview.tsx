import { GridLayout } from "../grid-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function GridLayoutPreview() {
  return (
    <PreviewFrame label="均等グリッドレイアウト">
      <GridLayout className="h-full">
        {Array.from({ length: 6 }, (_, index) => (
          <PreviewBlock key={index} />
        ))}
      </GridLayout>
    </PreviewFrame>
  );
}
