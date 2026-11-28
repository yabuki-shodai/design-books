import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type SidebarLayoutProps = LayoutProps & { sidebar: ReactNode };

export function SidebarLayout({ sidebar, children, className = "", ...props }: SidebarLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 gap-6 md:grid-cols-[14rem_minmax(0,1fr)] ${className}`}
    >
      <aside className="min-w-0">{sidebar}</aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
