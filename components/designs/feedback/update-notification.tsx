import Link from "next/link";
import { Download } from "lucide-react";
import type { ReactNode } from "react";
export function UpdateNotification({
  version = "2.4.0",
  message = "通知設定と検索機能を改善しました。",
  action,
  className = "",
}: { version?: string; message?: ReactNode; action?: ReactNode; className?: string } = {}) {
  return (
    <section
      role="status"
      className={`w-full rounded-xl border border-blue-200 bg-blue-50 p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        <Download aria-hidden="true" className="size-5 text-blue-700" />
        <h3 className="text-sm font-semibold">新しいバージョン {version}</h3>
      </div>
      <div className="mt-2 text-sm leading-6 text-neutral-600">{message}</div>
      <div className="mt-4">
        {action ?? (
          <Link
            href="/categories/accordion"
            className="rounded text-sm text-blue-700 underline focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            更新内容を見る
          </Link>
        )}
      </div>
    </section>
  );
}
