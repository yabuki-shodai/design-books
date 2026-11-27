import { ContainerLayout } from "../container-layout";
import { PreviewBlock, PreviewFrame } from "./preview-parts";

export function ContainerLayoutPreview() {
  return (
    <PreviewFrame label="最大幅を制限したコンテナレイアウト">
      <ContainerLayout size="sm" className="h-full border-x border-dashed border-neutral-300">
        <div className="flex h-full flex-col gap-4">
          <PreviewBlock className="h-8 shrink-0" />
          <PreviewBlock className="flex-1" />
          <PreviewBlock className="h-8 shrink-0" />
        </div>
      </ContainerLayout>
    </PreviewFrame>
  );
}
