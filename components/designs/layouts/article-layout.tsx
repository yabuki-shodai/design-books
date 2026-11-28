import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type ArticleLayoutProps = LayoutProps & {
  header?: ReactNode;
  sidebar?: ReactNode;
  footer?: ReactNode;
};

export function ArticleLayout({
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
