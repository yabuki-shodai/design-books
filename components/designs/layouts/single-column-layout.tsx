import type { LayoutProps } from "./layout-props";

export function SingleColumnLayout({ children, className = "", ...props }: LayoutProps) {
  return (
    <div {...props} className={`mx-auto flex w-full max-w-3xl flex-col gap-6 ${className}`}>
      {children}
    </div>
  );
}
