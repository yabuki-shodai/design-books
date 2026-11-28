import { ChatLayout } from "../chat-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function ChatLayoutPreview() {
  return (
    <PreviewFrame label="チャット画面レイアウト">
      <ChatLayout
        className="h-full"
        sidebar={
          <div className="space-y-5">
            {[0, 1, 2].map((index) => (
              <div key={index} className="flex gap-3">
                <PreviewBlock className="h-7 w-7 shrink-0 rounded-full" />
                <PreviewLines count={2} className="flex-1" />
              </div>
            ))}
          </div>
        }
        header={<PreviewBlock className="h-4 w-1/3" />}
        composer={
          <div className="flex gap-3">
            <PreviewBlock className="h-8 flex-1" />
            <PreviewBlock className="h-8 w-8" />
          </div>
        }
      >
        <div className="flex flex-col gap-5">
          <PreviewBlock className="w-3/4 border border-neutral-200 bg-white p-3">
            <PreviewLines count={2} />
          </PreviewBlock>
          <PreviewBlock className="w-2/3 self-end bg-neutral-200 p-3">
            <PreviewLines count={2} />
          </PreviewBlock>
          <PreviewBlock className="w-3/5 border border-neutral-200 bg-white p-3">
            <PreviewLines count={1} />
          </PreviewBlock>
        </div>
      </ChatLayout>
    </PreviewFrame>
  );
}
