import { TwoColumnLayout } from "../two-column-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function TwoColumnLayoutPreview() {
  return (
    <PreviewFrame label="2カラムレイアウト">
      <TwoColumnLayout className="h-full">
        <PreviewBlock />
        <PreviewBlock />
      </TwoColumnLayout>
    </PreviewFrame>
  );
}
