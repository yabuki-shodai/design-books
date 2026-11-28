import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title?: ReactNode;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function WarningAlert({
  title = "保存されていない変更があります",
  message = "ページを離れる前に変更内容を保存してください。",
  icon = <TriangleAlert aria-hidden="true" className="size-5" />,
  action,
  className = "",
}: Props = {}) {
  return (
    <div
      role="alert"
      className={`flex w-full items-start gap-3 rounded-lg border p-4 border-amber-300 bg-amber-50 text-amber-950 ${className}`}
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
