import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type SplitLayoutProps = LayoutProps & { secondary: ReactNode };

export function SplitLayout({ children, secondary, className = "", ...props }: SplitLayoutProps) {
  return (
    <div {...props} className={`grid w-full grid-cols-1 md:grid-cols-2 ${className}`}>
      <div className="min-w-0 p-6">{children}</div>
      <div className="min-w-0 border-t border-neutral-200 p-6 md:border-t-0 md:border-l">
        {secondary}
      </div>
    </div>
  );
}
