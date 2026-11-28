import type { ReactNode } from "react";
import { TooltipSurface } from "./tooltip-surface";
export function ShortcutTooltip({
  label = "検索",
  message = "検索を開く",
  shortcut = "⌘ K",
  className = "",
}: {
  label?: string;
  message?: ReactNode;
  shortcut?: string;
  className?: string;
} = {}) {
  return (
    <TooltipSurface label={label} className={className}>
      <span className="flex items-center gap-3">
        <span>{message}</span>
        <kbd className="rounded border border-neutral-600 px-1.5 py-0.5 font-mono">{shortcut}</kbd>
      </span>
    </TooltipSurface>
  );
}
