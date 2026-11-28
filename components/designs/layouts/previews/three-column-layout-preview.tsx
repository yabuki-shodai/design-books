import { ThreeColumnLayout } from "../three-column-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function ThreeColumnLayoutPreview() {
  return (
    <PreviewFrame label="3カラムレイアウト">
      <ThreeColumnLayout className="h-full">
        <PreviewBlock />
        <PreviewBlock />
        <PreviewBlock />
      </ThreeColumnLayout>
    </PreviewFrame>
  );
}
