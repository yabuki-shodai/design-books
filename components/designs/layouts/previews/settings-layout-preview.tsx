import { SettingsLayout } from "../settings-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function SettingsLayoutPreview() {
  return (
    <PreviewFrame label="設定画面レイアウト">
      <SettingsLayout
        className="h-full"
        header={<PreviewBlock className="h-5 w-1/4" />}
        navigation={
          <div className="space-y-5">
            <PreviewBlock className="h-7" />
            <PreviewLines count={4} />
          </div>
        }
        actions={
          <>
            <PreviewBlock className="h-7 w-16" />
            <PreviewBlock className="h-7 w-20 bg-neutral-200" />
          </>
        }
      >
        <div className="space-y-5">
          {[0, 1, 2].map((index) => (
            <div key={index} className="space-y-2">
              <PreviewBlock className="h-2 w-1/3" />
              <PreviewBlock className="h-8 border border-neutral-200 bg-neutral-50" />
            </div>
          ))}
        </div>
      </SettingsLayout>
    </PreviewFrame>
  );
}
