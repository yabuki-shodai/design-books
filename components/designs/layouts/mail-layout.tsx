"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * メールクライアントレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type MailLayoutProps = LayoutProps & {
  folders: ReactNode;
  messages: ReactNode;
  toolbar?: ReactNode;
};

function MailLayout({
  folders,
  messages,
  toolbar,
  children,
  className = "",
  ...props
}: MailLayoutProps) {
  return (
    <div {...props} className={`flex w-full flex-col bg-white ${className}`}>
      {toolbar != null && (
        <header className="shrink-0 border-b border-neutral-200 p-4">{toolbar}</header>
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[11rem_16rem_minmax(0,1fr)]">
        <nav
          aria-label="メールフォルダ"
          className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:col-span-2 lg:col-span-1 lg:border-r lg:border-b-0"
        >
          {folders}
        </nav>
        <div className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:border-r md:border-b-0">
          {messages}
        </div>
        <div className="min-h-0 min-w-0 overflow-auto p-4 sm:p-6">{children}</div>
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

function MailLayoutPreview() {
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

export { MailLayout };
export type { MailLayoutProps };
export { MailLayoutPreview as Example };
