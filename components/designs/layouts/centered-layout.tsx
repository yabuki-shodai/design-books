"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 中央配置レイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

function CenteredLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div {...props} className={`grid w-full place-items-center p-6 ${className}`}>
      <div className="w-full min-w-0 max-w-md">{children}</div>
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

function CenteredLayoutPreview() {
  return (
    <PreviewFrame label="中央配置レイアウト">
      <CenteredLayout className="h-full">
        <PreviewBlock className="space-y-5 border border-neutral-200 bg-white p-5">
          <PreviewLines count={2} />
          <PreviewBlock className="h-8" />
        </PreviewBlock>
      </CenteredLayout>
    </PreviewFrame>
  );
}

export { CenteredLayout };
export { CenteredLayoutPreview as Example };
