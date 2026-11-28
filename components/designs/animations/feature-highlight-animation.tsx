import type { ReactNode } from "react";
import { Motion } from "./motion";
export function FeatureHighlightAnimation({
  children,
  label,
  disabled = false,
}: {
  children: ReactNode;
  label: string;
  disabled?: boolean;
}) {
  return (
    <div className="relative">
      {children}
      <Motion
        effect="zoom"
        delay={600}
        disabled={disabled}
        className="absolute bottom-4 right-4 max-w-[75%] rounded-lg border border-teal-700 bg-teal-50 px-4 py-3 text-xs font-medium text-teal-900 shadow-sm"
      >
        {label}
      </Motion>
    </div>
  );
}
