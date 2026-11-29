"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 商品詳細画面レイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type ProductLayoutProps = LayoutProps & {
  gallery: ReactNode;
  related?: ReactNode;
};

function ProductLayout({
  gallery,
  related,
  children,
  className = "",
  ...props
}: ProductLayoutProps) {
  return (
    <div {...props} className={`mx-auto w-full max-w-6xl space-y-8 p-4 sm:p-6 ${className}`}>
      <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
        <div className="min-w-0">{gallery}</div>
        <div className="min-w-0">{children}</div>
      </div>
      {related != null && <div className="border-t border-neutral-200 pt-6">{related}</div>}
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

function ProductLayoutPreview() {
  return (
    <PreviewFrame label="商品詳細画面レイアウト">
      <ProductLayout
        gallery={
          <div className="space-y-3">
            <PreviewBlock className="h-52" />
            <div className="grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((index) => (
                <PreviewBlock key={index} className="h-10" />
              ))}
            </div>
          </div>
        }
        related={
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <PreviewBlock key={index} className="h-16" />
            ))}
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewBlock className="h-5 w-4/5" />
          <PreviewBlock className="h-4 w-1/3 bg-neutral-200" />
          <PreviewLines count={4} />
          <div className="flex gap-3">
            {[0, 1, 2].map((index) => (
              <PreviewBlock
                key={index}
                className="h-7 w-7 rounded-full border border-neutral-200"
              />
            ))}
          </div>
          <PreviewBlock className="h-9 bg-neutral-200" />
        </div>
      </ProductLayout>
    </PreviewFrame>
  );
}

export { ProductLayout };
export type { ProductLayoutProps };
export { ProductLayoutPreview as Example };
