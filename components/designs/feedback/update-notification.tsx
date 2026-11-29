"use client";

import { type ReactNode, useState } from "react";
import { Download } from "lucide-react";
import Link from "next/link";

/**
 * アップデート通知
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function UpdateNotification({
  version = "2.4.0",
  message = "通知設定と検索機能を改善しました。",
  action,
  className = "",
}: {
  version?: string;
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) {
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

function UpdateNotificationPreview() {
  const [updated, setUpdated] = useState(false);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {updated ? (
        <div role="status" className="rounded-xl border border-emerald-200 p-5 text-sm">
          サンプルをバージョン2.4.0に切り替えました。
          <button
            type="button"
            className="mt-4 block rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
            onClick={() => setUpdated(false)}
          >
            通知に戻る
          </button>
        </div>
      ) : (
        <UpdateNotification
          action={
            <button
              type="button"
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
              onClick={() => setUpdated(true)}
            >
              更新を試す
            </button>
          }
        />
      )}
    </div>
  );
}

export { UpdateNotification };
export { UpdateNotificationPreview as Example };
