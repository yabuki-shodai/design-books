"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 1カラムレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

function SingleColumnLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div {...props} className={`mx-auto flex w-full max-w-3xl flex-col gap-6 ${className}`}>
      {children}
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

function SingleColumnLayoutPreview() {
  return (
    <PreviewFrame label="1カラムレイアウト">
      <SingleColumnLayout className="h-full">
        <PreviewBlock className="flex-1" />
        <PreviewBlock className="flex-1" />
        <PreviewBlock className="flex-1" />
      </SingleColumnLayout>
    </PreviewFrame>
  );
}

export { SingleColumnLayout };
export { SingleColumnLayoutPreview as Example };
