"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * サイドバー付きレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type SidebarLayoutProps = LayoutProps & {
  sidebar: ReactNode;
};

function SidebarLayout({ sidebar, children, className = "", ...props }: SidebarLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 gap-6 md:grid-cols-[14rem_minmax(0,1fr)] ${className}`}
    >
      <aside className="min-w-0">{sidebar}</aside>
      <div className="min-w-0">{children}</div>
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

function SidebarLayoutPreview() {
  return (
    <PreviewFrame label="サイドバー付きレイアウト">
      <SidebarLayout
        className="h-full"
        sidebar={
          <PreviewBlock className="h-full p-4">
            <PreviewLines count={4} />
          </PreviewBlock>
        }
      >
        <PreviewBlock className="h-full" />
      </SidebarLayout>
    </PreviewFrame>
  );
}

export { SidebarLayout };
export type { SidebarLayoutProps };
export { SidebarLayoutPreview as Example };
