import type { ReactNode } from "react";
import { Motion } from "./motion";
export function WorkflowAnimation({
  steps,
  disabled = false,
}: {
  steps: ReactNode[];
  disabled?: boolean;
}) {
  return (
    <Motion group effect="up" staggerDelay={220} disabled={disabled}>
      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={i} data-motion-item className="border-t border-teal-700 pt-5">
            <span className="text-xs font-semibold tracking-widest text-teal-800">
              STEP {String(i + 1).padStart(2, "0")}
            </span>
            <div className="mt-4 text-sm leading-7 text-slate-600">{step}</div>
          </li>
        ))}
      </ol>
    </Motion>
  );
}
