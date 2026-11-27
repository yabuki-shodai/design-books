import { SplitLayout } from "../split-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function SplitLayoutPreview() {
  return (
    <PreviewFrame label="左右分割レイアウト">
      <SplitLayout
        className="h-full"
        secondary={<PreviewBlock className="h-full bg-neutral-200" />}
      >
        <PreviewBlock className="h-full" />
      </SplitLayout>
    </PreviewFrame>
  );
}
