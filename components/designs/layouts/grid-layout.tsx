import type { LayoutProps } from "./layout-props";

export type GridLayoutProps = LayoutProps & { columns?: 2 | 3 | 4 };

const columnsClassName = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export function GridLayout({ children, columns = 3, className = "", ...props }: GridLayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full auto-rows-fr grid-cols-1 gap-6 [&>*]:min-w-0 ${columnsClassName[columns]} ${className}`}
    >
      {children}
    </div>
  );
}
