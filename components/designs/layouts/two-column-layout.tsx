import type { LayoutProps } from "./layout-props";

export function TwoColumnLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div
      {...props}
      className={`grid w-full grid-cols-1 gap-6 md:grid-cols-2 [&>*]:min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}
