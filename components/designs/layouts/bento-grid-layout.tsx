import type { LayoutProps } from "./layout-props";

export function BentoGridLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full auto-rows-fr grid-cols-1 gap-4 md:grid-cols-3 [&>*]:min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

export type BentoGridItemProps = LayoutProps & { columnSpan?: 1 | 2; rowSpan?: 1 | 2 };

export function BentoGridItem({
  children,
  columnSpan = 1,
  rowSpan = 1,
  className = "",
  ...props
}: BentoGridItemProps) {
  return (
    <div
      {...props}
      className={`${columnSpan === 2 ? "md:col-span-2" : ""} ${rowSpan === 2 ? "md:row-span-2" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
