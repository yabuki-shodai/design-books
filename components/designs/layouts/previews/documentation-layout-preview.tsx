import { DocumentationLayout } from "../documentation-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function DocumentationLayoutPreview() {
  return (
    <PreviewFrame label="ドキュメントページレイアウト">
      <DocumentationLayout
        className="h-full"
        header={
          <div className="flex items-center justify-between gap-4">
            <PreviewBlock className="h-4 w-24" />
            <PreviewBlock className="h-6 w-1/4" />
          </div>
        }
        navigation={
          <div className="space-y-6">
            <PreviewLines count={4} />
            <PreviewLines count={3} />
          </div>
        }
        tableOfContents={
          <div className="space-y-4">
            <PreviewBlock className="h-2 w-2/3" />
            <PreviewLines count={4} />
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewBlock className="h-6 w-3/4" />
          <PreviewLines count={3} />
          <PreviewBlock className="border border-neutral-200 p-4">
            <PreviewLines count={4} />
          </PreviewBlock>
          <PreviewLines count={4} />
        </div>
      </DocumentationLayout>
    </PreviewFrame>
  );
}
