import { Check, Circle, CircleAlert } from "lucide-react";
export type ProcessStep = { label: string; status: "pending" | "current" | "complete" | "error" };
export function StepProgress({
  steps = [
    { label: "受付", status: "complete" },
    { label: "内容の確認", status: "current" },
    { label: "完了", status: "pending" },
  ],
  className = "",
}: { steps?: ProcessStep[]; className?: string } = {}) {
  return (
    <ol
      aria-label="処理の進行状況"
      className={`flex w-full flex-col gap-4 sm:flex-row ${className}`}
    >
      {steps.map((step, i) => {
        const Icon =
          step.status === "complete" ? Check : step.status === "error" ? CircleAlert : Circle;
        return (
          <li
            key={i}
            aria-current={step.status === "current" ? "step" : undefined}
            className="flex flex-1 items-center gap-3"
          >
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-full border ${step.status === "complete" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : step.status === "current" ? "border-neutral-900 bg-neutral-900 text-white" : step.status === "error" ? "border-red-300 text-red-700" : "border-neutral-200 text-neutral-400"}`}
            >
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <span className="text-sm">
              {step.label}
              <span className="block text-xs text-neutral-500">
                {
                  { pending: "待機中", current: "処理中", complete: "完了", error: "エラー" }[
                    step.status
                  ]
                }
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
