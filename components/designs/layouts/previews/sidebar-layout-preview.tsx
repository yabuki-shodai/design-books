import { SidebarLayout } from "../sidebar-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function SidebarLayoutPreview() {
  return (
    <PreviewFrame label="サイドバー付きレイアウト">
      <SidebarLayout
        className="h-full"
        sidebar={
          <PreviewBlock className="h-full p-4">
            <PreviewLines count={4} />
          </PreviewBlock>
        }
      >
        <PreviewBlock className="h-full" />
      </SidebarLayout>
    </PreviewFrame>
  );
}
