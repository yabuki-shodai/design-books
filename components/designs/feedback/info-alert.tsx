import { Info } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title?: ReactNode;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function InfoAlert({
  title = "お知らせ",
  message = "次回の更新は12月1日を予定しています。",
  icon = <Info aria-hidden="true" className="size-5" />,
  action,
  className = "",
}: Props = {}) {
  return (
    <div
      role="status"
      className={`flex w-full items-start gap-3 rounded-lg border p-4 border-sky-200 bg-sky-50 text-sky-950 ${className}`}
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
