import type { ReactNode } from "react";

export function CarouselPreviewFrame({
  children,
  fullWidth = false,
}: {
  children: ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <div className={fullWidth ? "w-full min-w-0" : "mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-6"}>
      {children}
    </div>
  );
}
