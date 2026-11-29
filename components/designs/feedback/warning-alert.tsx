"use client";

import { TriangleAlert } from "lucide-react";
import { type ReactNode, useState } from "react";

/**
 * 警告通知
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type Props = {
  title?: ReactNode;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

function WarningAlert({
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

function WarningAlertPreview() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {visible && <WarningAlert />}
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setVisible(!visible)}
      >
        {visible ? "非表示にする" : "もう一度表示"}
      </button>
    </div>
  );
}

export { WarningAlert };
export { WarningAlertPreview as Example };
