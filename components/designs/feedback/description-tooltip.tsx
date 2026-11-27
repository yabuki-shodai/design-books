import type { ReactNode } from "react";
import { TooltipSurface } from "./tooltip-surface";
export function DescriptionTooltip({
  label = "公開範囲",
  message = "リンクを知っている人だけが閲覧できます",
  title = "限定公開",
  className = "",
}: {
  label?: string;
  message?: ReactNode;
  title?: ReactNode;
  className?: string;
} = {}) {
  return (
    <TooltipSurface label={label} className={className}>
      <>
        <strong className="block font-medium">{title}</strong>
        <span className="mt-1 block text-neutral-300">{message}</span>
      </>
    </TooltipSurface>
  );
}
