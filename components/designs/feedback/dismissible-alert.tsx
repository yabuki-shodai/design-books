"use client";

import { type ReactNode, useState } from "react";
import { Info, X } from "lucide-react";

/**
 * 閉じるボタン付き通知
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function DismissibleAlert({
  title = "お知らせ",
  message = "プロフィールを更新できるようになりました。",
  onDismiss,
  className = "",
}: {
  title?: ReactNode;
  message?: ReactNode;
  onDismiss?: () => void;
  className?: string;
} = {}) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div
      role="status"
      className={`flex w-full items-start gap-3 rounded-lg border border-neutral-200 bg-white p-4 text-neutral-800 ${className}`}
    >
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-neutral-500" />
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium">{title}</h3>
        <div className="mt-1 text-sm leading-6 text-neutral-600">{message}</div>
      </div>
      <button
        type="button"
        aria-label="通知を閉じる"
        onClick={() => {
          setVisible(false);
          onDismiss?.();
        }}
        className="rounded p-1 text-neutral-500 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

function DismissibleAlertPreview() {
  const [key, setKey] = useState(0);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <DismissibleAlert key={key} />
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setKey(key + 1)}
      >
        通知を再表示
      </button>
    </div>
  );
}

export { DismissibleAlert };
export { DismissibleAlertPreview as Example };
