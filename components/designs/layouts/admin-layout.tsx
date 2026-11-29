"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 管理画面レイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type AdminLayoutProps = LayoutProps & {
  header: ReactNode;
  navigation: ReactNode;
  toolbar?: ReactNode;
};

function AdminLayout({
  header,
  navigation,
  toolbar,
  children,
  className = "",
  ...props
}: AdminLayoutProps) {
  return (
    <div {...props} className={`flex w-full flex-col bg-white ${className}`}>
      <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[5rem_minmax(0,1fr)]">
        <nav
          aria-label="管理メニュー"
          className="min-w-0 border-b border-neutral-200 p-4 md:border-r md:border-b-0"
        >
          {navigation}
        </nav>
        <div className="flex min-h-0 min-w-0 flex-col">
          {toolbar != null && (
            <div className="shrink-0 border-b border-neutral-200 p-4">{toolbar}</div>
          )}
          <div className="min-h-0 flex-1 overflow-auto bg-neutral-50 p-4 sm:p-6">{children}</div>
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

function AdminLayoutPreview() {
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

export { AdminLayout };
export type { AdminLayoutProps };
export { AdminLayoutPreview as Example };
