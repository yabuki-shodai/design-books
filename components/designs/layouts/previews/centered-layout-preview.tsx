import { CenteredLayout } from "../centered-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function CenteredLayoutPreview() {
  return (
    <PreviewFrame label="中央配置レイアウト">
      <CenteredLayout className="h-full">
        <PreviewBlock className="space-y-5 border border-neutral-200 bg-white p-5">
          <PreviewLines count={2} />
          <PreviewBlock className="h-8" />
        </PreviewBlock>
      </CenteredLayout>
    </PreviewFrame>
  );
}
