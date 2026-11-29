"use client";

import { useState } from "react";
import { Bell, Check } from "lucide-react";

/**
 * 通知センター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type CenterNotification = {
  id: string;
  title: string;
  time: string;
  read: boolean;
};

function NotificationCenter({
  initialNotifications = [
    { id: "1", title: "田中さんが資料にコメントしました", time: "5分前", read: false },
    { id: "2", title: "月次レポートの準備ができました", time: "1時間前", read: false },
    { id: "3", title: "プロフィールを更新しました", time: "昨日", read: true },
  ],
  className = "",
}: {
  initialNotifications?: CenterNotification[];
  className?: string;
} = {}) {
  const [items, setItems] = useState(initialNotifications);
  const unread = items.filter((x) => !x.read).length;
  return (
    <section
      aria-label="通知履歴"
      className={`w-full overflow-hidden rounded-xl border border-neutral-200 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 p-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Bell aria-hidden="true" className="size-4" />
          通知
          <span role="status" className="text-xs text-neutral-500">
            未読 {unread}件
          </span>
        </h3>
        <button
          type="button"
          disabled={!unread}
          onClick={() => setItems(items.map((x) => ({ ...x, read: true })))}
          className="rounded text-xs text-blue-700 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          すべて既読にする
        </button>
      </div>
      <ul className="divide-y divide-neutral-100">
        {items.map((item) => (
          <li
            key={item.id}
            className={`flex items-start gap-3 p-4 ${item.read ? "bg-white" : "bg-blue-50/50"}`}
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-6">{item.title}</p>
              <p className="mt-1 text-xs text-neutral-500">
                {item.time} · {item.read ? "既読" : "未読"}
              </p>
            </div>
            <button
              type="button"
              aria-label={`${item.title}を${item.read ? "未読" : "既読"}にする`}
              onClick={() =>
                setItems(items.map((x) => (x.id === item.id ? { ...x, read: !x.read } : x)))
              }
              className="rounded border border-neutral-200 bg-white p-2 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <Check
                aria-hidden="true"
                className={`size-4 ${item.read ? "text-blue-700" : "text-neutral-400"}`}
              />
            </button>
          </li>
        ))}
      </ul>
      {!items.length && <p className="p-6 text-sm text-neutral-500">通知はありません。</p>}
    </section>
  );
}

function NotificationCenterPreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <NotificationCenter />
    </div>
  );
}

export { NotificationCenter };
export type { CenterNotification };
export { NotificationCenterPreview as Example };
