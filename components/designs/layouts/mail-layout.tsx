import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type MailLayoutProps = LayoutProps & {
  folders: ReactNode;
  messages: ReactNode;
  toolbar?: ReactNode;
};

export function MailLayout({
  folders,
  messages,
  toolbar,
  children,
  className = "",
  ...props
}: MailLayoutProps) {
  return (
    <div {...props} className={`flex w-full flex-col bg-white ${className}`}>
      {toolbar != null && (
        <header className="shrink-0 border-b border-neutral-200 p-4">{toolbar}</header>
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[11rem_16rem_minmax(0,1fr)]">
        <nav
          aria-label="メールフォルダ"
          className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:col-span-2 lg:col-span-1 lg:border-r lg:border-b-0"
        >
          {folders}
        </nav>
        <div className="min-h-0 min-w-0 overflow-auto border-b border-neutral-200 p-4 md:border-r md:border-b-0">
          {messages}
        </div>
        <div className="min-h-0 min-w-0 overflow-auto p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
