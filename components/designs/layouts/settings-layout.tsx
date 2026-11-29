"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 設定画面レイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type SettingsLayoutProps = LayoutProps & {
  navigation: ReactNode;
  header?: ReactNode;
  actions?: ReactNode;
};

function SettingsLayout({
  navigation,
  header,
  actions,
  children,
  className = "",
  ...props
}: SettingsLayoutProps) {
  return (
    <div {...props} className={`mx-auto flex w-full max-w-6xl flex-col bg-white ${className}`}>
      {header != null && (
        <header className="shrink-0 border-b border-neutral-200 p-4 sm:p-6">{header}</header>
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 p-4 sm:p-6 md:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="設定メニュー" className="min-w-0">
          {navigation}
        </nav>
        <div className="flex min-h-0 min-w-0 flex-col rounded-lg border border-neutral-200">
          <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">{children}</div>
          {actions != null && (
            <div className="flex shrink-0 justify-end gap-3 border-t border-neutral-200 p-4">
              {actions}
            </div>
          )}
        </div>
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

function SettingsLayoutPreview() {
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

export { SettingsLayout };
export type { SettingsLayoutProps };
export { SettingsLayoutPreview as Example };
