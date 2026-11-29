"use client";

import { type ReactNode } from "react";
import { Wrench } from "lucide-react";
import Link from "next/link";

/**
 * メンテナンス状態
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function MaintenanceState({
  title = "メンテナンス中です",
  message = "終了予定：12月1日 06:00（日本時間）",
  action,
  className = "",
}: {
  title?: ReactNode;
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) {
  return (
    <section
      role="status"
      className={`flex w-full flex-col items-center rounded-xl border border-neutral-200 p-6 text-center sm:p-10 ${className}`}
    >
      <span className="mb-4 rounded-full p-3 text-neutral-600 bg-neutral-100">
        <Wrench aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/categories/feedback"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            稼働状況を見る
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
}

function MaintenanceStatePreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="">
        <MaintenanceState />
      </div>
    </div>
  );
}

export { MaintenanceState };
export { MaintenanceStatePreview as Example };
