import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type ChatLayoutProps = LayoutProps & {
  sidebar: ReactNode;
  header?: ReactNode;
  composer: ReactNode;
};

export function ChatLayout({
  sidebar,
  header,
  composer,
  children,
  className = "",
  ...props
}: ChatLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 bg-white md:grid-cols-[15rem_minmax(0,1fr)] ${className}`}
    >
      <aside className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:border-r md:border-b-0">
        {sidebar}
      </aside>
      <div className="flex min-h-0 min-w-0 flex-col">
        {header != null && (
          <header className="shrink-0 border-b border-neutral-200 p-4">{header}</header>
        )}
        <div
          role="log"
          aria-label="メッセージ"
          className="min-h-0 flex-1 overflow-y-auto bg-neutral-50 p-4"
        >
          {children}
        </div>
        <div className="shrink-0 border-t border-neutral-200 p-4">{composer}</div>
      </div>
    </div>
  );
}
