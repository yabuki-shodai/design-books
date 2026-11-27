"use client";
import { UpdateNotification } from "../update-notification";
import { useState } from "react";
export function UpdateNotificationPreview() {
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
