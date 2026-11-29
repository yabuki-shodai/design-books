"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * ベンタグリッドレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

function BentoGridLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full auto-rows-fr grid-cols-1 gap-4 md:grid-cols-3 [&>*]:min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

type BentoGridItemProps = LayoutProps & {
  columnSpan?: 1 | 2;
  rowSpan?: 1 | 2;
};

function BentoGridItem({
  children,
  columnSpan = 1,
  rowSpan = 1,
  className = "",
  ...props
}: BentoGridItemProps) {
  return (
    <div
      {...props}
      className={`${columnSpan === 2 ? "md:col-span-2" : ""} ${rowSpan === 2 ? "md:row-span-2" : ""} ${className}`}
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

function BentoGridLayoutPreview() {
  return (
    <PreviewFrame label="異なるサイズのグリッドレイアウト">
      <BentoGridLayout className="h-full">
        <BentoGridItem columnSpan={2} rowSpan={2}>
          <PreviewBlock className="h-full" />
        </BentoGridItem>
        <BentoGridItem>
          <PreviewBlock className="h-full bg-neutral-200" />
        </BentoGridItem>
        <BentoGridItem>
          <PreviewBlock className="h-full" />
        </BentoGridItem>
        <BentoGridItem columnSpan={2}>
          <PreviewBlock className="h-full bg-neutral-200" />
        </BentoGridItem>
        <BentoGridItem>
          <PreviewBlock className="h-full" />
        </BentoGridItem>
      </BentoGridLayout>
    </PreviewFrame>
  );
}

export { BentoGridLayout };
export { BentoGridItem };
export type { BentoGridItemProps };
export { BentoGridLayoutPreview as Example };
