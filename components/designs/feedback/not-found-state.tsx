"use client";

import { type ReactNode } from "react";
import { FileQuestion } from "lucide-react";
import Link from "next/link";

/**
 * 404エラー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function NotFoundState({
  title = "ページが見つかりません",
  message = "URLが変更されたか、ページが削除された可能性があります。",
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
      <span className="mb-2 font-mono text-5xl font-semibold tracking-tight text-neutral-300">
        404
      </span>
      <span className="mb-4 rounded-full p-3 text-neutral-600 bg-neutral-100">
        <FileQuestion aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            ホームに戻る
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
}

function NotFoundStatePreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="">
        <NotFoundState />
      </div>
    </div>
  );
}

export { NotFoundState };
export { NotFoundStatePreview as Example };
