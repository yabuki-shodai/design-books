import { Children } from "react";
import type { LayoutProps } from "./layout-props";

export function MasonryLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div {...props} className={`w-full columns-1 gap-6 sm:columns-2 lg:columns-3 ${className}`}>
      {Children.map(children, (child) => (
        <div className="mb-6 break-inside-avoid">{child}</div>
      ))}
    </div>
  );
}
