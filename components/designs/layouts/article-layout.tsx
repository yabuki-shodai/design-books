"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * 記事ページレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type ArticleLayoutProps = LayoutProps & {
  header?: ReactNode;
  sidebar?: ReactNode;
  footer?: ReactNode;
};

function ArticleLayout({
  header,
  sidebar,
  footer,
  children,
  className = "",
  ...props
}: ArticleLayoutProps) {
  return (
    <div {...props} className={`mx-auto w-full max-w-6xl space-y-8 p-4 sm:p-6 ${className}`}>
      {header != null && (
        <header className="max-w-3xl border-b border-neutral-200 pb-6">{header}</header>
      )}
      <div className={`grid gap-8 ${sidebar != null ? "lg:grid-cols-[minmax(0,1fr)_14rem]" : ""}`}>
        <article className="min-w-0 max-w-3xl">{children}</article>
        {sidebar != null && (
          <aside className="min-w-0 border-t border-neutral-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            {sidebar}
          </aside>
        )}
      </div>
      {footer != null && <footer className="border-t border-neutral-200 pt-6">{footer}</footer>}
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

function ArticleLayoutPreview() {
  return (
    <PreviewFrame label="記事ページレイアウト">
      <ArticleLayout
        header={
          <div className="space-y-3">
            <PreviewBlock className="h-6 w-4/5" />
            <PreviewBlock className="h-2 w-1/3" />
          </div>
        }
        sidebar={
          <div className="space-y-6">
            <PreviewBlock className="h-20" />
            <PreviewLines count={4} />
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewLines count={4} />
          <PreviewBlock className="h-28" />
          <PreviewLines count={5} />
        </div>
      </ArticleLayout>
    </PreviewFrame>
  );
}

export { ArticleLayout };
export type { ArticleLayoutProps };
export { ArticleLayoutPreview as Example };
