"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * チャット画面レイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type ChatLayoutProps = LayoutProps & {
  sidebar: ReactNode;
  header?: ReactNode;
  composer: ReactNode;
};

function ChatLayout({
  sidebar,
  header,
  composer,
  children,
  className = "",
  ...props
}: ChatLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 bg-white md:grid-cols-[15rem_minmax(0,1fr)] ${className}`}
    >
      <aside className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:border-r md:border-b-0">
        {sidebar}
      </aside>
      <div className="flex min-h-0 min-w-0 flex-col">
        {header != null && (
          <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
        )}
        <div
          role="log"
          aria-label="メッセージ"
          className="min-h-0 flex-1 overflow-y-auto bg-neutral-50 p-4"
        >
          {children}
        </div>
        <div className="shrink-0 border-t border-neutral-200 p-4">{composer}</div>
      </div>
    </div>
  );
}

type PreviewPartProps = {
  children?: ReactNode;
  className?: string;
};

function PreviewFrame({
  children,
  label,
}: PreviewPartProps & {
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="h-dvh min-h-[40rem] w-full overflow-auto rounded-lg border border-neutral-200 bg-white p-4 [[inert]_&]:h-[32rem] [[inert]_&]:min-h-0 [[inert]_&]:overflow-hidden"
    >
      {children}
    </div>
  );
}

function PreviewBlock({ children, className = "" }: PreviewPartProps) {
  return (
    <div aria-hidden="true" className={`min-h-0 min-w-0 rounded bg-neutral-100 ${className}`}>
      {children}
    </div>
  );
}

function PreviewLines({ count = 3, className = "" }: { count?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex min-w-0 flex-col gap-2 ${className}`}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={`h-2 shrink-0 rounded bg-neutral-200 ${index === count - 1 ? "w-2/3" : "w-full"}`}
        />
      ))}
    </div>
  );
}

function ChatLayoutPreview() {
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

export { ChatLayout };
export type { ChatLayoutProps };
export { ChatLayoutPreview as Example };
