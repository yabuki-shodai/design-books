import { MailLayout } from "../mail-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function MailLayoutPreview() {
  return (
    <PreviewFrame label="メールクライアントレイアウト">
      <MailLayout
        className="h-full"
        toolbar={
          <div className="flex justify-between gap-4">
            <PreviewBlock className="h-4 w-1/5" />
            <PreviewBlock className="h-4 w-1/3" />
          </div>
        }
        folders={
          <div className="space-y-6">
            <PreviewBlock className="h-8" />
            <PreviewLines count={5} />
          </div>
        }
        messages={
          <div className="space-y-4">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="border-b border-neutral-200 pb-4">
                <PreviewLines count={3} />
              </div>
            ))}
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewBlock className="h-5 w-3/4" />
          <div className="flex items-center gap-3">
            <PreviewBlock className="h-8 w-8 rounded-full" />
            <PreviewLines count={2} className="w-1/2" />
          </div>
          <div className="border-t border-neutral-200 pt-6">
            <PreviewLines count={7} />
          </div>
        </div>
      </MailLayout>
    </PreviewFrame>
  );
}
