"use client";
import { useRef } from "react";
import { SyncStatus } from "../sync-status";
import { useDemoProcess } from "./demo-process";
export function SyncStatusPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-4">
        <SyncStatus
          status={
            demo.status === "running"
              ? "syncing"
              : demo.status === "error"
                ? "error"
                : demo.status === "complete"
                  ? "synced"
                  : "idle"
          }
        />
        <button
          type="button"
          className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          disabled={demo.status === "running"}
          onClick={demo.start}
        >
          同期を試す
        </button>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={demo.fail}
            disabled={demo.status === "running"}
            onChange={(e) => demo.setFail(e.target.checked)}
          />
          同期失敗を再現
        </label>
        <p className="text-xs text-neutral-500">サンプル内の疑似処理です。</p>
      </div>
    </div>
  );
}
