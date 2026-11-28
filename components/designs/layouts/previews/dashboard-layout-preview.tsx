import { DashboardLayout } from "../dashboard-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function DashboardLayoutPreview() {
  return (
    <PreviewFrame label="ダッシュボードレイアウト">
      <DashboardLayout
        className="h-full"
        sidebar={
          <div className="space-y-6">
            <PreviewBlock className="h-6 w-2/3" />
            <PreviewLines count={5} />
          </div>
        }
        header={
          <div className="flex items-center justify-between gap-4">
            <PreviewBlock className="h-4 w-1/3" />
            <PreviewBlock className="h-6 w-6 rounded-full" />
          </div>
        }
      >
        <div className="grid h-full min-h-32 grid-rows-[1fr_2fr] gap-4">
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((index) => (
              <PreviewBlock key={index} className="border border-neutral-200 bg-white p-3">
                <PreviewLines count={2} />
              </PreviewBlock>
            ))}
          </div>
          <div className="grid grid-cols-[2fr_1fr] gap-3">
            <PreviewBlock className="border border-neutral-200 bg-white p-3">
              <PreviewLines count={3} />
            </PreviewBlock>
            <PreviewBlock className="border border-neutral-200 bg-white" />
          </div>
        </div>
      </DashboardLayout>
    </PreviewFrame>
  );
}
