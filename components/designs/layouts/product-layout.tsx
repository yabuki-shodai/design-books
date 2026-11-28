import type { ReactNode } from "react";
import type { LayoutProps } from "./layout-props";

export type ProductLayoutProps = LayoutProps & { gallery: ReactNode; related?: ReactNode };

export function ProductLayout({
  gallery,
  related,
  children,
  className = "",
  ...props
}: ProductLayoutProps) {
  return (
    <div {...props} className={`mx-auto w-full max-w-6xl space-y-8 p-4 sm:p-6 ${className}`}>
      <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
        <div className="min-w-0">{gallery}</div>
        <div className="min-w-0">{children}</div>
      </div>
      {related != null && <div className="border-t border-neutral-200 pt-6">{related}</div>}
    </div>
  );
}
