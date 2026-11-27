import type { LayoutProps } from "./layout-props";

export function ThreeColumnLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}
