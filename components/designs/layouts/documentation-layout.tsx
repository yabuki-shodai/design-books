import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type DocumentationLayoutProps = LayoutProps & {
  navigation: ReactNode;
  header?: ReactNode;
  tableOfContents?: ReactNode;
};

export function DocumentationLayout({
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
