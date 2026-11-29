"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * ダッシュボードレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type DashboardLayoutProps = LayoutProps & {
  sidebar: ReactNode;
  header?: ReactNode;
};

function DashboardLayout({
  sidebar,
  header,
  children,
  className = "",
  ...props
}: DashboardLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 bg-white md:grid-cols-[13rem_minmax(0,1fr)] ${className}`}
    >
      <aside className="min-w-0 border-b border-neutral-200 p-4 md:border-r md:border-b-0">
        {sidebar}
      </aside>
      <div className="flex min-h-0 min-w-0 flex-col">
        {header != null && (
          <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
        )}
        <div className="min-h-0 min-w-0 flex-1 overflow-auto bg-neutral-50 p-4 sm:p-6">
          {children}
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

function DashboardLayoutPreview() {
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

export { DashboardLayout };
export type { DashboardLayoutProps };
export { DashboardLayoutPreview as Example };
