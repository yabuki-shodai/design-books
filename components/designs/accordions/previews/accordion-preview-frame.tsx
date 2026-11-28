import type { ReactNode } from "react";

export function AccordionPreviewFrame({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full min-w-0 max-w-5xl p-4 sm:p-6">{children}</div>;
}
