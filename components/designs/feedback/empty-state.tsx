"use client";

import { type ReactNode, useState } from "react";
import { FolderOpen } from "lucide-react";
import Link from "next/link";

/**
 * データなしの空状態
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function EmptyState({
  title = "まだデータがありません",
  message = "最初の項目を追加すると、ここに表示されます。",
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
        <FolderOpen aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/categories/form"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            項目を追加
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
}

function EmptyStatePreview() {
  const [added, setAdded] = useState(false);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {added ? (
        <div className="rounded-xl border p-6">
          <p className="text-sm">新しいノート</p>
          <button
            type="button"
            className="mt-4 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
            onClick={() => setAdded(false)}
          >
            項目を削除
          </button>
        </div>
      ) : (
        <EmptyState
          action={
            <button
              type="button"
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
              onClick={() => setAdded(true)}
            >
              ノートを追加
            </button>
          }
        />
      )}
    </div>
  );
}

export { EmptyState };
export { EmptyStatePreview as Example };
