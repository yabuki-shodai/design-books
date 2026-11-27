"use client";
import { SavingStatus } from "../saving-status";
import { useRef, useEffect, useState } from "react";
import { useDemoProcess } from "./demo-process";
export function SavingStatusPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  const [text, setText] = useState("新しいノート");
  const [saved, setSaved] = useState("");
  const [pending, setPending] = useState("");
  useEffect(() => {
    if (demo.status === "complete") queueMicrotask(() => setSaved(pending));
  }, [demo.status, pending]);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-4">
        <label className="block text-sm">
          ノート
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </label>
        <SavingStatus
          status={
            demo.status === "running"
              ? "saving"
              : demo.status === "error"
                ? "error"
                : text === saved
                  ? "saved"
                  : "unsaved"
          }
        />
        <button
          type="button"
          className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          disabled={demo.status === "running" || !text.trim()}
          onClick={() => {
            setPending(text);
            demo.start();
          }}
        >
          サンプル内で保存
        </button>
        <p className="text-xs text-neutral-500">保存済み：{saved || "未保存"}</p>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={demo.fail}
            disabled={demo.status === "running"}
            onChange={(e) => demo.setFail(e.target.checked)}
          />
          保存の失敗を再現
        </label>
      </div>
    </div>
  );
}
