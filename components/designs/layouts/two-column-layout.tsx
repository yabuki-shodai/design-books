"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 2カラムレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

function TwoColumnLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 gap-6 md:grid-cols-2 [&>*]:min-w-0 ${className}`}
    >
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

function TwoColumnLayoutPreview() {
  return (
    <PreviewFrame label="2カラムレイアウト">
      <TwoColumnLayout className="h-full">
        <PreviewBlock />
        <PreviewBlock />
      </TwoColumnLayout>
    </PreviewFrame>
  );
}

export { TwoColumnLayout };
export { TwoColumnLayoutPreview as Example };
