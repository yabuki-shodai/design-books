"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * コンテナレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type ContainerLayoutProps = LayoutProps & {
  size?: "sm" | "md" | "lg" | "xl";
};

const widthClassName = { sm: "max-w-2xl", md: "max-w-4xl", lg: "max-w-6xl", xl: "max-w-7xl" };

function ContainerLayout({
  children,
  size = "lg",
  className = "",
  ...props
}: ContainerLayoutProps) {
  return (
    <div {...props} className={`mx-auto w-full px-4 sm:px-6 ${widthClassName[size]} ${className}`}>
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

function ContainerLayoutPreview() {
  return (
    <PreviewFrame label="最大幅を制限したコンテナレイアウト">
      <ContainerLayout size="sm" className="h-full border-x border-dashed border-neutral-300">
        <div className="flex h-full flex-col gap-4">
          <PreviewBlock className="h-8 shrink-0" />
          <PreviewBlock className="flex-1" />
          <PreviewBlock className="h-8 shrink-0" />
        </div>
      </ContainerLayout>
    </PreviewFrame>
  );
}

export { ContainerLayout };
export type { ContainerLayoutProps };
export { ContainerLayoutPreview as Example };
