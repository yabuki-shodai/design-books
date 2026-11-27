import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title?: ReactNode;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function SuccessAlert({
  title = "処理が完了しました",
  message = "変更内容を保存しました。",
  icon = <CircleCheck aria-hidden="true" className="size-5" />,
  action,
  className = "",
}: Props = {}) {
  return (
    <div
      role="status"
      className={`flex w-full items-start gap-3 rounded-lg border p-4 border-emerald-200 bg-emerald-50 text-emerald-950 ${className}`}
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
