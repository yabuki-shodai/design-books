import { AdminLayout } from "../admin-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function AdminLayoutPreview() {
  return (
    <PreviewFrame label="管理画面レイアウト">
      <AdminLayout
        className="h-full"
        header={
          <div className="flex justify-between gap-4">
            <PreviewBlock className="h-4 w-24" />
            <PreviewBlock className="h-4 w-12" />
          </div>
        }
        navigation={
          <div className="flex gap-3 md:flex-col">
            {[0, 1, 2].map((index) => (
              <PreviewBlock key={index} className="h-8 w-8 shrink-0" />
            ))}
          </div>
        }
        toolbar={
          <div className="flex justify-between gap-4">
            <PreviewBlock className="h-4 w-1/3" />
            <PreviewBlock className="h-4 w-16" />
          </div>
        }
      >
        <div className="h-full min-h-24 space-y-4 rounded border border-neutral-200 bg-white p-3">
          <div className="grid grid-cols-[1fr_2fr_1fr] gap-3 border-b border-neutral-200 pb-3">
            {[0, 1, 2].map((index) => (
              <PreviewBlock key={index} className="h-3" />
            ))}
          </div>
          <PreviewLines count={4} />
        </div>
      </AdminLayout>
    </PreviewFrame>
  );
}
