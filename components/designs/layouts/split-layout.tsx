"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 左右分割レイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type SplitLayoutProps = LayoutProps & {
  secondary: ReactNode;
};

function SplitLayout({ children, secondary, className = "", ...props }: SplitLayoutProps) {
  return (
    <div {...props} className={`grid w-full grid-cols-1 md:grid-cols-2 ${className}`}>
      <div className="min-w-0 p-6">{children}</div>
      <div className="min-w-0 border-t border-neutral-200 p-6 md:border-t-0 md:border-l">
        {secondary}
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

function SplitLayoutPreview() {
  return (
    <PreviewFrame label="左右分割レイアウト">
      <SplitLayout
        className="h-full"
        secondary={<PreviewBlock className="h-full bg-neutral-200" />}
      >
        <PreviewBlock className="h-full" />
      </SplitLayout>
    </PreviewFrame>
  );
}

export { SplitLayout };
export type { SplitLayoutProps };
export { SplitLayoutPreview as Example };
