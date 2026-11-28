import { CircleX } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title?: ReactNode;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function ErrorAlert({
  title = "保存できませんでした",
  message = "入力内容を確認して、もう一度お試しください。",
  icon = <CircleX aria-hidden="true" className="size-5" />,
  action,
  className = "",
}: Props = {}) {
  return (
    <div
      role="alert"
      className={`flex w-full items-start gap-3 rounded-lg border p-4 border-red-200 bg-red-50 text-red-950 ${className}`}
    >
      <span aria-hidden="true" className="mt-0.5 shrink-0">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="mt-1 text-sm leading-6">{message}</div>
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
}
