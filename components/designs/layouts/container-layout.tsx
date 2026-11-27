import type { LayoutProps } from "./layout-props";

export type ContainerLayoutProps = LayoutProps & { size?: "sm" | "md" | "lg" | "xl" };

const widthClassName = { sm: "max-w-2xl", md: "max-w-4xl", lg: "max-w-6xl", xl: "max-w-7xl" };

export function ContainerLayout({
  children,
  size = "lg",
  className = "",
  ...props
}: ContainerLayoutProps) {
  return (
    <div {...props} className={`mx-auto w-full px-4 sm:px-6 ${widthClassName[size]} ${className}`}>
      {children}
    </div>
  );
}
