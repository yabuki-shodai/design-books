"use client";
import { useState } from "react";
import { CircleCheck, Info, TriangleAlert, X } from "lucide-react";
export type StackNotification = {
  id: string;
  message: string;
  tone?: "success" | "info" | "warning";
};
export function NotificationStack({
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
