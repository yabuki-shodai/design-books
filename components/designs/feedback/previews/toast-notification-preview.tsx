"use client";
import { ToastNotification } from "../toast-notification";
import { useState } from "react";
export function ToastNotificationPreview() {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(0);
  const [position, setPosition] = useState<
    "bottom-right" | "top-right" | "bottom-left" | "top-left"
  >("bottom-right");
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="relative min-h-72 rounded-xl border border-dashed border-neutral-200 p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
            onClick={() => {
              setKey(key + 1);
              setOpen(true);
            }}
          >
            通知を表示
          </button>
          <select
            aria-label="通知の表示位置"
            value={position}
            onChange={(e) => setPosition(e.target.value as typeof position)}
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            <option value="bottom-right">右下</option>
            <option value="top-right">右上</option>
            <option value="bottom-left">左下</option>
            <option value="top-left">左上</option>
          </select>
        </div>
        <ToastNotification
          key={key}
          open={open}
          position={position}
          message="サンプルの通知を表示しました。"
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}
