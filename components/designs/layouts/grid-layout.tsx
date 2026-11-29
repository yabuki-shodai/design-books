"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 均等グリッドレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type GridLayoutProps = LayoutProps & {
  columns?: 2 | 3 | 4;
};

const columnsClassName = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

function GridLayout({ children, columns = 3, className = "", ...props }: GridLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full auto-rows-fr grid-cols-1 gap-6 [&>*]:min-w-0 ${columnsClassName[columns]} ${className}`}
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

function GridLayoutPreview() {
  return (
    <PreviewFrame label="均等グリッドレイアウト">
      <GridLayout className="h-full">
        {Array.from({ length: 6 }, (_, index) => (
          <PreviewBlock key={index} />
        ))}
      </GridLayout>
    </PreviewFrame>
  );
}

export { GridLayout };
export type { GridLayoutProps };
export { GridLayoutPreview as Example };
