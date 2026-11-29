"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { Bell } from "lucide-react";

/**
 * 通知バナー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function NotificationBanner({
  message = "利用規約を更新しました。変更内容をご確認ください。",
  action = (
    <Link
      href="/categories/typography"
      className="rounded whitespace-nowrap underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      変更内容を見る
    </Link>
  ),
  className = "",
}: {
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) {
  return (
    <div
      role="status"
      className={`flex w-full flex-wrap items-center justify-between gap-4 border-y border-sky-200 bg-sky-50 px-5 py-3 text-sm text-sky-950 ${className}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Bell aria-hidden="true" className="size-4 shrink-0" />
        <div className="min-w-0 leading-6">{message}</div>
      </div>
      {action}
    </div>
  );
}

function NotificationBannerPreview() {
  return (
    <div className="relative isolate w-full">
      <NotificationBanner />
    </div>
  );
}

export { NotificationBanner };
export { NotificationBannerPreview as Example };
