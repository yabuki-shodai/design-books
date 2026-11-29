"use client";

import { useState } from "react";
import { CircleCheck, TriangleAlert, Info, X } from "lucide-react";

/**
 * 通知スタック
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type StackNotification = {
  id: string;
  message: string;
  tone?: "success" | "info" | "warning";
};

function NotificationStack({
  initialNotifications = [
    { id: "1", message: "下書きを保存しました。", tone: "success" },
    { id: "2", message: "新しいコメントが届きました。", tone: "info" },
  ],
  onDismiss,
  className = "",
}: {
  initialNotifications?: StackNotification[];
  onDismiss?: (id: string) => void;
  className?: string;
} = {}) {
  const [items, setItems] = useState(initialNotifications.slice(0, 5));
  return (
    <div className={`w-full space-y-2 ${className}`}>
      <span className="sr-only" role="status">
        通知 {items.length}件
      </span>
      {items.map((item) => {
        const Icon =
          item.tone === "success" ? CircleCheck : item.tone === "warning" ? TriangleAlert : Info;
        return (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white p-4 text-sm shadow-sm"
          >
            <Icon
              aria-hidden="true"
              className={`size-5 shrink-0 ${item.tone === "success" ? "text-emerald-700" : item.tone === "warning" ? "text-amber-700" : "text-sky-700"}`}
            />
            <span className="flex-1">{item.message}</span>
            <button
              type="button"
              aria-label={`${item.message}を閉じる`}
              onClick={() => {
                setItems(items.filter((x) => x.id !== item.id));
                onDismiss?.(item.id);
              }}
              className="rounded p-1 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        );
      })}
      {items.length === 0 && (
        <p className="p-4 text-center text-sm text-neutral-500">通知はありません。</p>
      )}
    </div>
  );
}

function NotificationStackPreview() {
  const [key, setKey] = useState(0);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <NotificationStack key={key} />
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setKey(key + 1)}
      >
        初期状態に戻す
      </button>
    </div>
  );
}

export { NotificationStack };
export type { StackNotification };
export { NotificationStackPreview as Example };
