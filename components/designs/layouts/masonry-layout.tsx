"use client";

import { type ComponentPropsWithoutRef, Children, type ReactNode } from "react";

/**
 * メイソンリーレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

function MasonryLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div {...props} className={`w-full columns-1 gap-6 sm:columns-2 lg:columns-3 ${className}`}>
      {Children.map(children, (child) => (
        <div className="mb-6 break-inside-avoid">{child}</div>
      ))}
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

const heights = ["h-32", "h-48", "h-24", "h-40", "h-28", "h-44"];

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

function MasonryLayoutPreview() {
  return (
    <PreviewFrame label="高さの異なる要素を配置するレイアウト">
      <MasonryLayout>
        {heights.map((height, index) => (
          <PreviewBlock key={index} className={`${height} p-4`}>
            <PreviewLines count={2} />
          </PreviewBlock>
        ))}
      </MasonryLayout>
    </PreviewFrame>
  );
}

export { MasonryLayout };
export { MasonryLayoutPreview as Example };
