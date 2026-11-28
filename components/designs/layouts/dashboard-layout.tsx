import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type DashboardLayoutProps = LayoutProps & { sidebar: ReactNode; header?: ReactNode };

export function DashboardLayout({
  sidebar,
  header,
  children,
  className = "",
  ...props
}: DashboardLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 bg-white md:grid-cols-[13rem_minmax(0,1fr)] ${className}`}
    >
      <aside className="min-w-0 border-b border-neutral-200 p-4 md:border-r md:border-b-0">
        {sidebar}
      </aside>
      <div className="flex min-h-0 min-w-0 flex-col">
        {header != null && (
          <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
        )}
        <div className="min-h-0 min-w-0 flex-1 overflow-auto bg-neutral-50 p-4 sm:p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
