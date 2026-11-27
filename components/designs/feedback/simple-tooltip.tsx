import type { ReactNode } from "react";
import { TooltipSurface } from "./tooltip-surface";
export function SimpleTooltip({
  label = "保存する",
  message = "変更を保存します",
  className = "",
}: {
  label?: string;
  message?: ReactNode;
  className?: string;
} = {}) {
  return (
    <TooltipSurface label={label} className={className}>
      {message}
    </TooltipSurface>
  );
}
