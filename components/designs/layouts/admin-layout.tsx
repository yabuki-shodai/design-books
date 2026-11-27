import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type AdminLayoutProps = LayoutProps & {
  header: ReactNode;
  navigation: ReactNode;
  toolbar?: ReactNode;
};

export function AdminLayout({
  header,
  navigation,
  toolbar,
  children,
  className = "",
  ...props
}: AdminLayoutProps) {
  return (
    <div {...props} className={`flex w-full flex-col bg-white ${className}`}>
      <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[5rem_minmax(0,1fr)]">
        <nav
          aria-label="管理メニュー"
          className="min-w-0 border-b border-neutral-200 p-4 md:border-r md:border-b-0"
        >
          {navigation}
        </nav>
        <div className="flex min-h-0 min-w-0 flex-col">
          {toolbar != null && (
            <div className="shrink-0 border-b border-neutral-200 p-4">{toolbar}</div>
          )}
          <div className="min-h-0 flex-1 overflow-auto bg-neutral-50 p-4 sm:p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
