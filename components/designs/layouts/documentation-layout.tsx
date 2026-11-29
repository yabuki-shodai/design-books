"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * ドキュメントページレイアウト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type LayoutProps = ComponentPropsWithoutRef<"div">;

type DocumentationLayoutProps = LayoutProps & {
  navigation: ReactNode;
  header?: ReactNode;
  tableOfContents?: ReactNode;
};

function DocumentationLayout({
  navigation,
  header,
  tableOfContents,
  children,
  className = "",
  ...props
}: DocumentationLayoutProps) {
  return (
    <div {...props} className={`flex w-full flex-col bg-white ${className}`}>
      {header != null && (
        <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
      )}
      <div
        className={`grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[13rem_minmax(0,1fr)] ${tableOfContents != null ? "xl:grid-cols-[13rem_minmax(0,1fr)_12rem]" : ""}`}
      >
        <nav
          aria-label="ドキュメントメニュー"
          className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:border-r md:border-b-0"
        >
          {navigation}
        </nav>
        <article className="min-h-0 min-w-0 overflow-auto p-4 sm:p-6">{children}</article>
        {tableOfContents != null && (
          <aside
            aria-label="目次"
            className="min-w-0 border-t border-neutral-200 p-4 md:col-start-2 xl:col-start-3 xl:border-t-0 xl:border-l"
          >
            {tableOfContents}
          </aside>
        )}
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

function DocumentationLayoutPreview() {
  return (
    <PreviewFrame label="ドキュメントページレイアウト">
      <DocumentationLayout
        className="h-full"
        header={
          <div className="flex items-center justify-between gap-4">
            <PreviewBlock className="h-4 w-24" />
            <PreviewBlock className="h-6 w-1/4" />
          </div>
        }
        navigation={
          <div className="space-y-6">
            <PreviewLines count={4} />
            <PreviewLines count={3} />
          </div>
        }
        tableOfContents={
          <div className="space-y-4">
            <PreviewBlock className="h-2 w-2/3" />
            <PreviewLines count={4} />
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewBlock className="h-6 w-3/4" />
          <PreviewLines count={3} />
          <PreviewBlock className="border border-neutral-200 p-4">
            <PreviewLines count={4} />
          </PreviewBlock>
          <PreviewLines count={4} />
        </div>
      </DocumentationLayout>
    </PreviewFrame>
  );
}

export { DocumentationLayout };
export type { DocumentationLayoutProps };
export { DocumentationLayoutPreview as Example };
