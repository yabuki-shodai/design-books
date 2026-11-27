import { SingleColumnLayout } from "../single-column-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function SingleColumnLayoutPreview() {
  return (
    <PreviewFrame label="1カラムレイアウト">
      <SingleColumnLayout className="h-full">
        <PreviewBlock className="flex-1" />
        <PreviewBlock className="flex-1" />
        <PreviewBlock className="flex-1" />
      </SingleColumnLayout>
    </PreviewFrame>
  );
}
