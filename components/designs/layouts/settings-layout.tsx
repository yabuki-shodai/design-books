import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type SettingsLayoutProps = LayoutProps & {
  navigation: ReactNode;
  header?: ReactNode;
  actions?: ReactNode;
};

export function SettingsLayout({
  navigation,
  header,
  actions,
  children,
  className = "",
  ...props
}: SettingsLayoutProps) {
  return (
    <div {...props} className={`mx-auto flex w-full max-w-6xl flex-col bg-white ${className}`}>
      {header != null && (
        <header className="shrink-0 border-b border-neutral-200 p-4 sm:p-6">{header}</header>
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 p-4 sm:p-6 md:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="設定メニュー" className="min-w-0">
          {navigation}
        </nav>
        <div className="flex min-h-0 min-w-0 flex-col rounded-lg border border-neutral-200">
          <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">{children}</div>
          {actions != null && (
            <div className="flex shrink-0 justify-end gap-3 border-t border-neutral-200 p-4">
              {actions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
