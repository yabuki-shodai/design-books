import type { LayoutProps } from "./layout-props";

export function CenteredLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div {...props} className={`grid w-full place-items-center p-6 ${className}`}>
      <div className="w-full min-w-0 max-w-md">{children}</div>
    </div>
  );
}
